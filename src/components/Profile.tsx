import React from 'react';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import styles from '../styles/Profile.module.css';
import type { imageType } from '../types/imageType';
import type { socialType } from '../types/socialType';
import type { profileType } from '../types/profileType';

type propsType = {
    picture: imageType;
    description: profileType['description'];
    socials: socialType[];
    onProjectsClick: () => void;
}

const Profile = ({ picture, description, socials, onProjectsClick }: propsType) => {

    const github = socials.find(social => /github/i.test(social.name));

    return (
        <div className={styles.container}>
            <div className={styles.profileWrapper}>
                <div className={`${styles.imageRing} ${styles.appear}`}>
                    {github ? (
                        <a href={github.url} className={styles.imageContainer} target="_blank">
                            <Image
                                style={{ objectFit: "cover" }}
                                src={picture.url}
                                alt={picture.alt || 'Image'}
                                fill={true}
                                sizes="(max-width: 788px) 315px, 450px"
                                priority={true}
                            />
                            <div className={styles.overlay}>
                                <Image 
                                    src={github.image.url} 
                                    alt={github.image.url} 
                                    width={50} 
                                    height={50} 
                                    style={{ borderRadius: "50%" }}
                                />
                                <span>GitHub</span>
                            </div>
                        </a>
                    ) : (
                        <div className={styles.imageContainer}>
                            <Image
                                style={{ objectFit: "cover" }}
                                src={picture.url}
                                alt={picture.alt || 'Image'}
                                fill={true}
                                sizes="(max-width: 788px) 315px, 450px"
                                priority={true}
                            />
                        </div>
                    )}
                </div>

                <div className={styles.introContainer}>
                    <p className={`${styles.job} ${styles.appear} ${styles.delay1}`}>Développeur Full Stack Junior</p>
                    <h1 className={`${styles.name} ${styles.appear} ${styles.delay1}`}>Franck ROY</h1>
                    <p className={`${styles.catchphrase} ${styles.appear} ${styles.delay2}`}>
                        Je conçois et développe des applications web, de la base de données jusqu&apos;à l&apos;interface.
                    </p>

                    <div className={`${styles.description} ${styles.appear} ${styles.delay2}`}>
                        <PortableText value={description} />
                    </div>

                    <div className={`${styles.buttons} ${styles.appear} ${styles.delay2}`}>
                        <button type="button" className={styles.mainButton} onClick={onProjectsClick}>
                            Voir mes projets
                        </button>
                        {socials.map((social, i) => {
                            return (
                                <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className={styles.textButton}>
                                    {social.name}
                                </a>
                            )
                        })}
                    </div>
                </div>
            </div>

            <p className={styles.scrollHint} aria-hidden="true">Fais défiler ↓</p>
        </div>
    )
};

export default Profile;
