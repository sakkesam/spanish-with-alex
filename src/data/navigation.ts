export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

export const SITE_META = {
    name: "Spanish with Alex",
    tagline:
        "Online European Spanish tutoring for UK exam prep and everyday conversation.",
    location: "UK-based · Home in Murcia, Spain",
} as const;

export const HEADER_NAV: NavItem[] = [
    { label: "Lessons", href: "/#lessons" },
    { label: "How I Teach", href: "/#how-i-teach" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
];

export const HEADER_CTA: NavItem = {
    label: "Enquire",
    href: "/#enquire",
};

export const FOOTER_NAV = {
    explore: [...HEADER_NAV, HEADER_CTA] satisfies NavItem[],
    connect: [
        {
            label: "Instagram (@spanish.with.alex)",
            href: "https://www.instagram.com/spanish.with.alex/",
            external: true,
        },
        {
            label: "TES Teaching Resources",
            href: "https://www.tes.com/teaching-resources/shop/alexvaughan11",
            external: true,
        },
    ] satisfies NavItem[],
};
