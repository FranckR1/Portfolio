import React, { useState } from 'react';
import styles from '../styles/Projects.module.css';
import type { projectType } from '../types/projectType';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

import Project from './elements/Project';

type propsType = {
    projects: projectType[];
}

const Projects = ({ projects }: propsType) => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const projectCount = projects.length;

    const showPrevious = () => setCurrentIndex((currentIndex - 1 + projectCount) % projectCount);
    const showNext = () => setCurrentIndex((currentIndex + 1) % projectCount);

    if (projectCount === 0) return null;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className="revealTitle"><span>Projets</span></h2>

                <div className={styles.controls}>
                    <span className={styles.counter} aria-live="polite">
                        {currentIndex + 1} / {projectCount}
                    </span>
                    <button type="button" className={styles.arrow} onClick={showPrevious} aria-label="Projet précédent">
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>
                    <button type="button" className={`${styles.arrow} ${styles.arrowNext}`} onClick={showNext} aria-label="Projet suivant">
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                </div>
            </div>

            <div className={styles.projectList}>
                {projects.map((project, i) => {
                    return (
                        <div key={i} className={`${i === currentIndex ? '' : styles.hiddenOnDesktop} reveal`}>
                            <Project project={project} />
                        </div>
                    )
                })}
            </div>

            <div className={styles.dots}>
                {projects.map((project, i) => {
                    return (
                        <button
                            key={i}
                            type="button"
                            className={styles.dotButton}
                            onClick={() => setCurrentIndex(i)}
                            aria-label={`Aller au projet ${i + 1}`}
                        >
                            <span className={`${styles.dot} ${i === currentIndex ? styles.dotActive : ''}`}></span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default Projects;
