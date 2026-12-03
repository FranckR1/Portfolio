import React from 'react';
import styles from '../styles/Projects.module.css';
import type { projectType } from '../types/projectType';

import Project from './elements/Project';

type propsType = {
    projects: projectType[];
}

const Projects = ({ projects }: propsType) => {
    return (
        <div className={styles.container}>
            <h2 className="revealTitle"><span>Projets</span></h2>
            <div className={`${styles.projects} reveal`}>
                {projects.map((project, i) => {
                    return (
                        <section key={i} className={styles.section}>
                            <Project project={project}/>
                        </section>
                    )
                })}
            </div>
        </div>
    )
}

export default Projects;
