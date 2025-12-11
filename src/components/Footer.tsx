export function Footer() {
    return (
        <footer className="py-6 border-t mt-auto">
            <div className="container mx-auto text-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Raffle Rocket. All rights reserved.</p>
                <p className="mt-1">A demo app built with Next.js, Firebase, and Tailwind CSS.</p>
            </div>
        </footer>
    );
}
