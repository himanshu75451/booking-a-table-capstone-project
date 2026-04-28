import { Outlet, ScrollRestoration } from "react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function App() {
    return (
        <div className="max-w-screen min-h-screen grid grid-rows-[auto_auto_1fr_auto] font-primary bg-neutral-50 text-neutral-900">
            <ScrollRestoration />
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
}

export default App;
