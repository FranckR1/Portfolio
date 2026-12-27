import React, { useState, useEffect } from 'react';
import styles from '../styles/NavBar.module.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faX } from '@fortawesome/free-solid-svg-icons';

import type { refName, refType } from '../types/refType';
import type { socialType } from '../types/socialType';

type propsType = {
    refHome: HTMLElement | null;
    refs: refType;
    socials: socialType[];
};

const NavBar = ({ refHome, refs, socials }: propsType) => {

    const [showMenu, setShowMenu] = useState(false);
    // Section currently in the middle of the screen, highlighted in the menu
    const [activeSection, setActiveSection] = useState<refName | null>(null);

    const sectionNames = Object.keys(refs) as refName[];

    const handleShowMenu = () => setShowMenu(!showMenu);

    // Close the mobile menu with the Escape key
    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Escape') setShowMenu(false);
    }

    const scrollTo = (ref: HTMLElement | null) => {
        ref?.scrollIntoView({ behavior: 'smooth' });
        setShowMenu(false);
    }

    // Watch the sections: the one crossing the middle of the screen becomes active
    useEffect(() => {
        const names = Object.keys(refs) as refName[];

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const sectionName = names.find(name => refs[name] === entry.target);
                if (!sectionName) return;

                if (entry.isIntersecting) {
                    setActiveSection(sectionName);
                } else {
                    // Leaving the middle of the screen: un-highlight it, unless another section is already active
                    setActiveSection(current => current === sectionName ? null : current);
                }
            });
        }, { rootMargin: '-50% 0px -50% 0px' });

        names.forEach(name => {
            const section = refs[name];
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, [refs]);

    return (
        <nav className={styles.container} aria-label="Navigation principale" onKeyDown={handleKeyDown}>
            <button type="button" className={styles.name} onClick={() => scrollTo(refHome)} aria-label="Franck Roy, retour en haut">
                FRANCK ROY
            </button>

            {/* Mobile only: dark background behind the open menu, a click on it closes the menu */}
            {showMenu && <div className={styles.backdrop} onClick={() => setShowMenu(false)} aria-hidden="true"></div>}

            {/* On computer: the links in the bar. On mobile: a panel under the bar */}
            <div id="navMenu" className={`${styles.menuPanel} ${showMenu ? styles.open : ''}`}>
                <ul className={styles.menuSection}>
                    {sectionNames.map((name) => {
                        return (
                            <li key={name}>
                                <button
                                    type="button"
                                    className={`${styles.link} ${activeSection === name ? styles.active : ''}`}
                                    onClick={() => scrollTo(refs[name])}
                                    aria-current={activeSection === name ? 'true' : undefined}
                                >
                                    {name}
                                </button>
                            </li>
                        )
                    })}
                </ul>

                <div className={styles.menuSocials}>
                    {socials.map((social, i) => {
                        return (
                            <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                {social.name}
                            </a>
                        )
                    })}
                </div>
            </div>

            <button type="button" className={styles.menuButton} onClick={handleShowMenu} aria-label={showMenu ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={showMenu} aria-controls="navMenu">
                <FontAwesomeIcon icon={showMenu ? faX : faBars} className={styles.menuIcon}/>
            </button>
        </nav>
    )
};

export default NavBar;
