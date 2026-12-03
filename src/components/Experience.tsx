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
            <div className={`${styles.experiences} reveal`}>
                {experiences.map((experience, i) => {
                    return (
                        <section key={i} className={styles.section}>
                            <Experience experience={experience} />
                        </section>)
                })}
            </div>
        </div>
    )
}

export default Experiences;
