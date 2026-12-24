export const Email = "info@echelonindustries.net";
export const PhoneNumber = "+92 21 358 01075";
export const SecondaryPhoneNumber = "+92 307 444 1083";
/** The mobile number, in the form WhatsApp links need. */
export const WhatsAppNumber = "923074441083";
export const FullAddress = "201, 16-C, Lane 12, Khayaban-e-Ittehad, Phase II Ext, DHA, Karachi 75500, Pakistan";

export const phoneLink = (number: string) => `tel:${number.replace(/\s/g, "")}`;

export const SocialLinks = [
    { label: "Facebook", link: "https://www.facebook.com/p/Echelon-Industries-61555921736727/" },
    { label: "LinkedIn", link: "https://www.linkedin.com/company/echelon-industries/" },
    { label: "Instagram", link: "https://www.instagram.com/echelonindustries/?e=12561505-cf3b-4666-b2df-d316bcf7eccf&g=5" },
];

export const Address = {
    street: "201, 16-C, Lane 12, Khayaban-e-Ittehad, Phase II Ext, DHA",
    city: "Karachi",
    region: "Sindh",
    postalCode: "75500",
};
