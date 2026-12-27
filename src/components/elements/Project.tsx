import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from '../../styles/Project.module.css';
import { PortableText } from 'next-sanity';
import type { projectType } from '../../types/projectType';

type propsType = {
    project: projectType;
}

const Project = ({ project }: propsType) => {

    const { 
        projectTitle,
        date,
        onProgress,
        mainImage,
        images,
        skills,
        description,
        githubLinks,
    } = project;

    const allImages = [mainImage, ...images];
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const selectedImage = allImages[selectedImageIndex];

    const [ dateString, setDateString ] = useState('');

    useEffect(() => {
        !onProgress && setDateString(Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(new Date(date)));   
    }, [onProgress, date]);

    return (
        <article className={styles.container}>
            <div className={styles.gallery}>
                <div className={styles.mainImageContainer}>
                    <Image
                        style={{ objectFit: "contain" }}
                        src={selectedImage.url}
                        alt={selectedImage.alt || projectTitle}
                        fill
                        sizes="(max-width: 900px) 100vw, 600px"
                    />
                </div>

                {allImages.length > 1 && <div className={styles.thumbnails}>
                    {allImages.map((image, i) => {
                        return (
                            <button
                                key={i}
                                type="button"
                                className={`${styles.thumbnail} ${i === selectedImageIndex ? styles.thumbnailActive : ''}`}
                                onClick={() => setSelectedImageIndex(i)}
                                aria-label={`Voir l'image ${i + 1}`}
                            >
                                <Image
                                    style={{ objectFit: "cover" }}
                                    src={image.url}
                                    alt=""
                                    fill
                                    sizes="150px"
                                />
                            </button>
                        )
                    })}
                </div>}
            </div>

            <div className={styles.details}>
                <div>
                    <span className={`${styles.badge} ${onProgress ? styles.badgeInProgress : ''}`}>
                        {onProgress ? 'En cours' : `Terminé · ${dateString}`}
                    </span>
                </div>

                <h3 className={styles.title}>{projectTitle}</h3>

                <div className={styles.description}>
                    <PortableText value={description} />
                </div>

                <ul className={styles.skills} aria-label="Technologies">
                    {skills.map((skill, i) => {
                        return (
                            <li key={i} className={styles.skill}>{skill.skill}</li>
                        );
                    })}
                </ul>

                {githubLinks[0] && <div className={styles.links}>
                    {githubLinks.map((link, i) => {
                        return (
                            <a key={i} href={link.url} className={styles.link} target="_blank" rel="noopener noreferrer">
                                {link.name} ↗
                            </a>
                        );
                    })}
                </div>}
            </div>
        </article>
    )
}

export default Project;
