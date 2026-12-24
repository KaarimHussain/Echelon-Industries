import { phoneLink } from "@/components/Content";
import { EmailText, Photo, Section } from "@/components/Page";

const employees = [
    {
        name: "Usama Ahmed",
        position: "General Managing Director",
        phone: "+92 307 444 1083",
        email: "usama@echelonindustries.net",
        image: "/Team/Usama Ahmed.webp"
    },
    {
        name: "Hassan Ahmed",
        position: "Deputy General Managing Director",
        phone: null,
        email: null,
        image: "/Team/Hassan Ahmed.webp"
    },
    {
        name: "Khalid Waseem",
        position: "Senior Sales Manager",
        phone: "+92 307 444 1090",
        email: "khalid@echelonindustries.net",
        image: "/Team/Khalid-Waseem.webp"
    },
    {
        name: "Taha Saifuddin",
        position: "Manager Sales & Application",
        phone: "+92 307 444 1087",
        email: "taha@echelonindustries.net",
        image: "/Team/Taha-Saifuddin.webp"
    },
    {
        name: "Arbab Gilani",
        position: "General Manager (Sales & Marketing)",
        phone: "+92 300 922 7096",
        email: "gm.sales@echelonindustries.net",
        image: "/Team/Arbab Gilani.webp"
    },
    {
        name: "Muhammad Farooq Azam",
        position: "Senior Manager Sales & Technical",
        phone: "+92 307 444 1095",
        email: "engineering@echelonindustries.net",
        image: "/Team/Muhammad-Farooq-Azam.webp"
    },
    {
        name: "Mushtaq Attari",
        position: "Application Engineer",
        phone: "+92 307 444 1090",
        email: "application@echelonindustries.net",
        image: "/Team/Mushtaq-Attari.webp"
    },
];

/** Every person's number and email are written out, with no need to point at the photo first. */
export default function OurCompanyEmployee() {
    return (
        <Section title="Our Team" intro="Decades of combined experience in HVACR, fire fighting and automation. You are welcome to contact them directly.">
            <ul className="grid gap-6 lg:grid-cols-2">
                {employees.map((employee) => (
                    <li key={employee.name} className="flex flex-col gap-5 border border-border bg-white p-4 sm:flex-row">
                        <Photo src={employee.image} alt={employee.name} className="aspect-[4/5] w-40 shrink-0 self-start" />
                        <div className="min-w-0">
                            <h3 className="text-2xl">{employee.name}</h3>
                            <p>{employee.position}</p>
                            {employee.phone && <p className="mt-3"><a href={phoneLink(employee.phone)} className="text-link inline-block py-1 text-xl">{employee.phone}</a></p>}
                            {employee.email && <p><a href={`mailto:${employee.email}`} className="text-link inline-block py-1"><EmailText email={employee.email} /></a></p>}
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
