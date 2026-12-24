import { useDragScroll } from "@/hooks/use-drag-scroll";
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MapPin, Package, Calendar, MessageCircle, Loader2 } from 'lucide-react';
import { productCategories, type ProductCategory } from "@/data/ProductCategories"
import { productsData } from "@/data/ProductListingData"
import { allCities } from "@/data/Locations"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner";

const TIMING_OPTIONS = [
    "ASAP", "Within 1 Month", "1-3 Months", "3+ Months", "Just Researching"
];

/** Shows one product range, or an overview of all ranges when no category is given. */
export default function ProductsListing({ category }: { category?: ProductCategory }) {
    const strip = useDragScroll<HTMLDivElement>();
    const { hash, key } = useLocation();
    const [selectedProductForInquiry, setSelectedProductForInquiry] = useState<any>(null);
    const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

    // Form States
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [city, setCity] = useState("");
    const [product, setProduct] = useState("");
    const [timing, setTiming] = useState("");
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false);

    // Someone who picks a range from a menu wants the products. Someone arriving from search starts at the top.
    useEffect(() => {
        const cameFromLink = key !== 'default' && category;
        if (hash === '#product-listing' || cameFromLink) {
            document.getElementById('product-listing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [category, hash, key]);

    const handleInquiryClick = (productData: any) => {
        setSelectedProductForInquiry(productData);
        setProduct(productData.name);
        setIsInquiryModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (!name.trim()) {
            toast.error("Please enter your name.");
            return;
        }
        if (!phone.trim()) {
            toast.error("Please enter your phone number.");
            return;
        }
        if (!city) {
            toast.error("Please select your city.");
            return;
        }
        if (!product) {
            toast.error("Please select a product.");
            return;
        }
        if (!timing) {
            toast.error("Please select your required timing.");
            return;
        }

        setLoader(true);

        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // Clear form
            setName("");
            setPhone("");
            setCity("");
            setTiming("");
            setMessage("");
            
            toast.success(`Inquiry sent for ${product}! We will contact you shortly.`);
            setIsInquiryModalOpen(false);
        } catch (error) {
            toast.error("An error occurred. Please try again later.");
        } finally {
            setLoader(false);
        }
    };

    const products = category ? productsData.filter((item) => item.category === category.name) : [];

    return (
        <div className="min-h-screen w-full relative">
            <div className="container mx-auto page-gutter grid grid-cols-12">
                {/* Sidebar */}
                <div className={`relative col-span-12 min-w-0 lg:col-span-3 lg:block ${category ? "" : "hidden"}`}>
                    <nav aria-label="Product ranges" className="sticky top-20 bg-white lg:border-r border-border">
                        <div ref={strip} className="-mx-5 flex gap-2 overflow-x-auto px-5 pt-8 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:py-8">
                            {productCategories.map((item) => {
                                const active = item.slug === category?.slug;
                                return (
                                    <Link
                                        key={item.slug}
                                        to={`/products/${item.slug}`}
                                        aria-current={active ? "page" : undefined}
                                        className={`relative block shrink-0 whitespace-nowrap border border-border px-5 py-3 transition-colors lg:whitespace-normal lg:border-x-0 lg:border-t-0 lg:px-8 lg:py-4 duration-200 ${active
                                            ? "bg-surface font-semibold text-primary-deep"
                                            : "font-medium text-muted-foreground hover:text-secondary"
                                            }`}
                                    >
                                        {item.name}
                                        {active && <span aria-hidden="true" className="absolute right-0 top-1/2 hidden size-0 lg:block -translate-y-1/2 border-y-[12px] border-r-[12px] border-y-transparent border-r-primary" />}
                                    </Link>
                                );
                            })}
                        </div>
                    </nav>
                </div>

                {/* Products Grid */}
                <div className="col-span-12 lg:col-span-9 scroll-mt-20" id='product-listing'>
                    <div className="py-8 lg:pl-8">
                        <h2 className="mb-2 text-4xl font-bold text-secondary">{category ? `${category.name} range` : "Choose a product range"}</h2>
                        <p className="mb-8 text-muted-foreground">{category ? "Select a product to request a quote or a datasheet." : "Each range lists its products with photos and a quote form."}</p>

                        {!category ? (
                            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                                {productCategories.map((item) => {
                                    const range = productsData.filter((product) => product.category === item.name);
                                    return (
                                        <li key={item.slug}>
                                            <Link to={`/products/${item.slug}`} className="group flex h-full flex-col border border-border bg-white transition-colors duration-300 hover:border-primary">
                                                <span className="block h-52 overflow-hidden bg-muted">
                                                    <img src={range[0].image} alt={range[0].name} loading="lazy" decoding="async" className="h-full w-full object-contain transition-[scale] duration-700 group-hover:scale-105" />
                                                </span>
                                                <span className="flex flex-grow flex-col gap-2 p-6">
                                                    <span className="text-2xl font-bold leading-tight text-secondary group-hover:text-primary-deep">{item.label}</span>
                                                    <span className="leading-relaxed text-muted-foreground">{item.summary}</span>
                                                    <span className="mt-auto pt-2 font-semibold text-primary-deep">{range.length} products</span>
                                                </span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {products.map((p) => (
                                    <div
                                        key={p.id}
                                        onClick={() => handleInquiryClick(p)}
                                        className="group bg-white overflow-hidden transition-colors duration-300 h-full border border-zinc-200 hover:border-primary cursor-pointer flex flex-col"
                                    >
                                        <div className="relative h-64 bg-muted overflow-hidden flex items-center justify-center">
                                            <img
                                                src={p.image}
                                                alt={p.name}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-contain object-center group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500 flex items-center justify-center">
                                                <div className="bg-white text-primary-deep px-6 py-2 rounded-full font-bold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                                                    Request Info
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-6 flex flex-col gap-3 flex-grow">
                                            <h3 className="text-2xl font-bold text-foreground">
                                                {p.name}
                                            </h3>
                                            <p className="text-muted-foreground text-sm leading-relaxed">
                                                {p.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Inquiry Modal */}
            <AnimatePresence>
                {isInquiryModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsInquiryModalOpen(false)}
                            className="absolute inset-0 bg-black/70"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative bg-white w-full max-w-5xl rounded overflow-hidden shadow-2xl"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsInquiryModalOpen(false)}
                                className="absolute top-6 right-6 p-2 bg-muted rounded-full hover:bg-muted-foreground hover:text-white transition-all z-10"
                            >
                                <X className="size-5" />
                            </button>

                            <div className="flex flex-col md:flex-row h-full">
                                {/* Left Side - Product Preview (Mobile: Top) */}
                                <div className="md:w-5/12 bg-zinc-50 p-8 flex flex-col justify-center border-r border-zinc-100">
                                    <div className="aspect-square rounded-2xl overflow-hidden mb-6 shadow-md">
                                        <img src={selectedProductForInquiry?.image} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-foreground mb-2">{selectedProductForInquiry?.name}</h2>
                                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary-deep text-xs font-bold rounded-full uppercase tracking-wider mb-4">
                                        {selectedProductForInquiry?.category}
                                    </span>
                                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                                        Request a custom quote or technical specifications for this product.
                                    </p>
                                </div>

                                {/* Right Side - Form */}
                                <div className="md:w-7/12 p-10">
                                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                        <Send className="size-5 text-primary-deep" /> Send Inquiry
                                    </h3>

                                    <form className="space-y-4" onSubmit={handleSubmit}>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">Full Name</label>
                                            <Input 
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                disabled={loader}
                                                required 
                                                placeholder="John Doe" 
                                                className="h-11 rounded-xl bg-zinc-50/50" 
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">Phone</label>
                                                <Input 
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    disabled={loader}
                                                    required 
                                                    type="tel" 
                                                    placeholder="+92 ..." 
                                                    className="h-11 rounded-xl bg-zinc-50/50" 
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1 flex items-center gap-1"><MapPin className="size-3" /> Location</label>
                                                <select 
                                                    value={city}
                                                    onChange={(e) => setCity(e.target.value)}
                                                    disabled={loader}
                                                    required 
                                                    className="flex h-11 w-full rounded-xl border border-input bg-zinc-50/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none transition-all cursor-pointer"
                                                >
                                                    <option value="">Select City</option>
                                                    {allCities.map(c => <option key={c} value={c}>{c}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1 flex items-center gap-1"><Package className="size-3" /> Product</label>
                                                <select 
                                                    value={product}
                                                    onChange={(e) => setProduct(e.target.value)}
                                                    disabled={loader}
                                                    required 
                                                    className="flex h-11 w-full rounded-xl border border-input bg-zinc-50/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none transition-all cursor-pointer"
                                                >
                                                    {productsData.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                                                </select>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1 flex items-center gap-1"><Calendar className="size-3" /> Required When</label>
                                                <select 
                                                    value={timing}
                                                    onChange={(e) => setTiming(e.target.value)}
                                                    disabled={loader}
                                                    required 
                                                    className="flex h-11 w-full rounded-xl border border-input bg-zinc-50/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none transition-all cursor-pointer"
                                                >
                                                    <option value="">Select Timing</option>
                                                    {TIMING_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">Message (Optional)</label>
                                            <Textarea 
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                disabled={loader}
                                                rows={3} 
                                                placeholder="Tell us more about your project needs..." 
                                                className="rounded-xl bg-zinc-50/50 resize-none min-h-[100px]" 
                                            />
                                        </div>

                                        <div className='flex gap-2 justify-center items-center flex-col'>
                                            <Button 
                                                type="submit" 
                                                disabled={loader}
                                                className="w-full h-14 text-base font-bold mt-4 flex items-center justify-center gap-2"
                                            >
                                                {loader ? (
                                                    <>Processing... <Loader2 className="size-5 animate-spin" /></>
                                                ) : (
                                                    "Request Quote"
                                                )}
                                            </Button>
                                            <div className="flex items-center gap-2 w-full">
                                                <div className="bg-primary/20 w-full h-[1px]"></div>
                                                <span className="text-[10px] font-bold text-muted-foreground">OR</span>
                                                <div className="bg-primary/20 w-full h-[1px]"></div>
                                            </div>
                                            <Button
                                                type="button"
                                                variant={"secondary"}
                                                disabled={loader}
                                                className="w-full h-14 text-base font-bold flex items-center justify-center gap-2"
                                                onClick={() => {
                                                    const phoneNumber = "923074441083";
                                                    const whatsappMessage = `Hello Echelon Industries! I'm interested in the "${selectedProductForInquiry?.name}". Could you please provide more information and a quote?`;
                                                    const encodedMessage = encodeURIComponent(whatsappMessage);
                                                    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
                                                }}
                                            >
                                                Message Us On WhatsApp <MessageCircle className="size-5 text-[#25D366]" />
                                            </Button>

                                        </div>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
