function Footer() {
    return (
        <footer className="bg-[#0F1F22] px-6 py-6 text-center text-[#E8F1EF]">
            <p>
                © {new Date().getFullYear()} Steve Musili ·{" "}
                <a href="#home" className="font-semibold underline">
                    Back to top
                </a>
            </p>
        </footer>

    );
}

export default Footer;