// src/data/menu.ts

type MenuItem = {
    name: string;
    link: string;
    children?: MenuItem[];
    showArrow?: boolean;
};

export const headerMenu: MenuItem[] = [
    { name: 'Über mich', link: '/ueber-mich' },
    { name: 'Mein Angebot', link: '/angebot' },
    { name: 'Meine Blogbeiträge', link: '/blog' },
];

export const footerMenu = [{ name: 'Style Guide', link: '/style-guide' }];

export const legalMenu = [
    { name: 'Privacy Policy', link: '/legal/privacy-policy' },
    { name: 'Terms of Service', link: '/legal/terms-of-service' },
];
