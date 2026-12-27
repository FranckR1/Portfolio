import React from 'react';
import styles from '../../styles/Experience.module.css';
import Image from 'next/image';
import { PortableText } from 'next-sanity';

import type { experienceType } from '../../types/experienceType';
import { formatMonthYear } from '../../utils/formatMonthYear';

type propsType = {
    experience: experienceType;
}

const Experience = ({ experience }: propsType) => {

    const {
        jobTitle,
        company,
        description,
        location,
        industry,
        startDate,
        endDate,
        logo,
        skills,
    } = experience;

    const isOngoing = !endDate;

    const startDateStr = formatMonthYear(startDate);
    const endDateStr = isOngoing ? '' : formatMonthYear(endDate);

    const placeAndIndustry = [location, industry].filter(Boolean).join(' · ');

    return (
        <article className={styles.container}>
            <div className={styles.imageContainer}>
                <Image
                    className={styles.image}
                    style={{ objectFit: "contain" }}
                    src={logo.url}
                    alt={logo.alt || company}
                    fill
                    sizes='72px'
                />
            </div>
            <div className={styles.content}>
                <div className={styles.titleContainer}>
                    <h3 className={styles.title}>
                        {jobTitle} <span className={styles.company}>· {company}</span>
                    </h3>
                    <p className={styles.dates}>
                        <time>{startDateStr}</time>
                        <span> – </span>
                        {isOngoing
                            ? <span className={styles.ongoingBadge}>Aujourd&apos;hui</span>
                            : <time>{endDateStr}</time>}
                    </p>
                </div>

                {placeAndIndustry && <p className={styles.place}>{placeAndIndustry}</p>}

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
            </div>
        </article>
    )
}

export default Experience;
