import React from 'react';
import styles from '../styles/Experiences.module.css';
import Experience from './elements/Experience';

import type { experienceType } from '../types/experienceType';

type propsType = {
    experiences: experienceType[];
}

const Experiences = ({ experiences }: propsType) => {

    return (
        <div className={styles.container}>
            <h2 className="revealTitle"><span>Expériences</span></h2>
            <ol className={styles.timeline}>
                {experiences.map((experience, i) => {
                    return (
                        <li key={i} className={`${styles.timelineItem} reveal`}>
                            <span className={styles.timelineDot} aria-hidden="true"></span>
                            <Experience experience={experience} />
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}

export default Experiences;
