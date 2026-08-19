import Link from "next/link";
import Image from "next/image";

import styles from "./mainHeader.module.css";
import logoImg from "@/assets/logo.png";
import NavLink from "./nav-links";

function MainHeader(){
    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <Image src={logoImg} alt="A plate with food on it" priority/>
                Ubuntu Bites
            </Link>

            <nav className={styles.nav}>
                <ul>
                    <li>
                        <NavLink href="/meals">Browse Meals</NavLink>
                    </li>
                    <li>
                        <NavLink href="/community">Foodies Community</NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default MainHeader;