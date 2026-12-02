import React, { useState, useRef, forwardRef, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import { Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Set up the PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface FlipbookViewerProps {
    file: string;
}

// HTMLFlipBook requires forwardRef for its children pages
const PageContainer = forwardRef<HTMLDivElement, { pageNumber: number; width: number; height: number }>(
    ({ pageNumber, width, height: _height }, ref) => {
        return (
            <div ref={ref} className="page shadow-lg overflow-hidden border-r border-zinc-800 bg-white">
                <Page
                    pageNumber={pageNumber}
                    width={width}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    devicePixelRatio={1.2}
                    className="flex justify-center items-center"
                />
            </div>
        );
    }
);
PageContainer.displayName = "PageContainer";

export default function FlipbookViewer({ file }: FlipbookViewerProps) {
    const [numPages, setNumPages] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    
    // For PC 3D Book
    const flipBookRef = useRef<any>(null);
    
    // For Mobile Vertical Slider
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const [direction, setDirection] = useState<number>(1); // 1 = up (next), -1 = down (prev)

    const [dimensions, setDimensions] = useState({ width: 500, height: 700 });

    useEffect(() => {
        const handleResize = () => {
            // Target height is 80vh
            let targetHeight = window.innerHeight * 0.8;
            let targetPageWidth = targetHeight / 1.414;

            // Check if arrows fit (approx 100px total space by default)
            let maxAvailableTotalWidth = window.innerWidth - 100; 
            
            if (window.innerWidth < 768) {
                // MOBILE: Single Page
                maxAvailableTotalWidth = window.innerWidth - 140; // Leave more space for arrows on mobile to create gap
                if (targetPageWidth > maxAvailableTotalWidth) {
                    targetPageWidth = maxAvailableTotalWidth;
                    targetHeight = targetPageWidth * 1.414;
                }
                setIsMobile(true);
            } else {
                // PC: 2-Page Spread
                if (targetPageWidth * 2 > maxAvailableTotalWidth) {
                    targetPageWidth = maxAvailableTotalWidth / 2;
                    targetHeight = targetPageWidth * 1.414;
                }
                setIsMobile(false);
            }

            setDimensions({ width: targetPageWidth, height: targetHeight });
        };

        handleResize(); // Set initial size
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const bookWidth = dimensions.width;
    const bookHeight = dimensions.height;

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages);
        setIsLoading(false);
    }

    const onPageFlipPC = (e: any) => {
        // e.data is the current page index (0-based)
        setCurrentPage(e.data + 1);
    };

    const nextButtonClick = () => {
        if (isMobile) {
            setDirection(1);
            setCurrentPage((p) => Math.min(p + 1, numPages));
        } else {
            if (flipBookRef.current) {
                flipBookRef.current.pageFlip().flipNext();
            }
        }
    };

    const prevButtonClick = () => {
        if (isMobile) {
            setDirection(-1);
            setCurrentPage((p) => Math.max(p - 1, 1));
        } else {
            if (flipBookRef.current) {
                flipBookRef.current.pageFlip().flipPrev();
            }
        }
    };

    const handleMobilePageClick = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const y = e.clientY - rect.top;
        
        // Click on top half goes to previous page, bottom half goes to next page
        if (y < rect.height / 2) {
            if (currentPage > 1) prevButtonClick();
        } else {
            if (currentPage < numPages) nextButtonClick();
        }
    };

    // Mobile Framer Motion Variants
    const slideVariants: any = {
        enter: (direction: number) => ({
            y: direction > 0 ? "100%" : "-100%",
            opacity: 0
        }),
        center: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeInOut" }
        },
        exit: (direction: number) => ({
            y: direction > 0 ? "-100%" : "100%",
            opacity: 0,
            transition: { duration: 0.5, ease: "easeInOut" }
        })
    };

    return (
        <div className="flex flex-col items-center justify-center w-full min-h-[80vh] py-2 relative overflow-hidden">
            
            {/* Loading State */}
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-50 text-primary">
                    <Loader2 className="w-10 h-10 animate-spin mb-4" />
                    <p className="text-xl font-medium animate-pulse">Loading Book...</p>
                </div>
            )}

            {/* Document wrapper loads the PDF */}
            <Document
                file={file}
                onLoadSuccess={onDocumentLoadSuccess}
                loading={null}
                className="flex justify-center w-full"
            >
                {numPages > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full flex justify-center"
                    >
                        
                        {isMobile ? (
                            // MOBILE VIEW: Vertical Slide
                            <div 
                                className="relative overflow-hidden shadow-2xl rounded-sm cursor-pointer"
                                style={{ width: bookWidth, height: bookHeight }}
                                onClick={handleMobilePageClick}
                            >
                                <AnimatePresence initial={false} custom={direction}>
                                    <motion.div
                                        key={currentPage}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        className="absolute inset-0"
                                    >
                                        <PageContainer 
                                            pageNumber={currentPage} 
                                            width={bookWidth} 
                                            height={bookHeight} 
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        ) : (
                            // PC VIEW: 3D HTMLFlipBook
                            /* @ts-ignore */
                            <HTMLFlipBook
                                width={bookWidth}
                                height={bookHeight}
                                size="fixed"
                                minWidth={100}
                                maxWidth={2000}
                                minHeight={100}
                                maxHeight={2800}
                                maxShadowOpacity={0.5}
                                showCover={false}
                                mobileScrollSupport={false} // Disabled since we handle mobile ourselves
                                usePortrait={false}
                                onFlip={onPageFlipPC}
                                className="flipbook-container"
                                ref={flipBookRef}
                            >
                                {Array.from(new Array(numPages), (_, index) => (
                                    <PageContainer 
                                        key={`page_${index + 1}`} 
                                        pageNumber={index + 1} 
                                        width={bookWidth} 
                                        height={bookHeight} 
                                    />
                                ))}
                            </HTMLFlipBook>
                        )}

                        {/* Navigation Controls */}
                        <div 
                            className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 z-10 pointer-events-none px-2"
                            style={{ 
                                width: isMobile ? `${bookWidth + 140}px` : `${(bookWidth * 2) + 160}px`, 
                                maxWidth: '100%' 
                            }}
                        >
                            <button 
                                onClick={prevButtonClick}
                                disabled={currentPage === 1}
                                className="pointer-events-auto bg-primary/20 hover:bg-primary/50 text-primary hover:text-white p-3 rounded-full backdrop-blur-md transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-xl"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>
                            <button 
                                onClick={nextButtonClick}
                                disabled={currentPage >= numPages}
                                className="pointer-events-auto bg-primary/20 hover:bg-primary/50 text-primary hover:text-white p-3 rounded-full backdrop-blur-md transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-xl"
                            >
                                <ChevronRight className="w-8 h-8" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </Document>

            {/* Page Counter */}
            {!isLoading && numPages > 0 && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-10 px-6 py-2 rounded-full bg-secondary text-secondary-foreground border border-zinc-700 font-medium tracking-wider"
                >
                    Page {currentPage} of {numPages}
                </motion.div>
            )}

        </div>
    );
}
