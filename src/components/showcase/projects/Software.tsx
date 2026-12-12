import React from 'react';
import { apps, featured, links, Project, projectCategories, skills } from '../../../constants/cak3d';

export interface SoftwareProjectsProps {}

// sites that refuse to load inside the PC (or live on the private tailnet) open in a new tab instead
const runsHere = (url: string) => url.startsWith('https://') && !/github\.com|\.ts\.net|discord\.gg|nitrado|arachnotes-web|flash\.html/.test(url);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <div className="text-block" style={styles.card}>
        <div style={styles.cardHeader}>
            <h3>
                {project.name}
                {project.wip && <span style={styles.wip}> (WIP)</span>}
            </h3>
            {(project.platforms || project.language) && <p style={styles.lang}>{project.platforms || project.language}</p>}
        </div>
        {project.description && <p>{project.description}</p>}
        <div style={styles.links}>
            {project.url && runsHere(project.url) && (
                <a
                    href={project.url}
                    onClick={(e) => {
                        e.preventDefault();
                        window.dispatchEvent(new CustomEvent('cak3d-browse', { detail: { url: project.url } }));
                    }}
                >
                    <p>Run on this PC</p>
                </a>
            )}
            {project.url && (
                <a rel="noreferrer" target="_blank" href={project.url}>
                    <p>Open it up</p>
                </a>
            )}
            {(project.hub || project.repo) && (
                <a rel="noreferrer" target="_blank" href={project.hub || project.repo}>
                    <p>Project page</p>
                </a>
            )}
        </div>
    </div>
);

const SoftwareProjects: React.FC<SoftwareProjectsProps> = (props) => {
    return (
        <div className="site-page-content">
            <h1>Software</h1>
            <h3>Bots, Apps, Firmware & 3D Worlds</h3>
            <br />
            <div className="text-block">
                <p>
                    My DayZ server tweaks are all about glitch-free experiences.
                    I enjoy a very immersive realistic feel when it comes to
                    gaming, so that's what I aim to provide with my edits. The
                    bots keep the communities running around the clock, and the
                    rest of the workshop is apps, ESP32 firmware, Raspberry Pi
                    tools and 3D worlds.
                </p>
            </div>
            {featured.map((p) => (
                <ProjectCard key={p.name} project={p} />
            ))}
            <br />
            <h2>The Builds</h2>
            <br />
            <p>
                Every build lives on{' '}
                <a rel="noreferrer" target="_blank" href={links.hub}>
                    CAK3D_Creations
                </a>
                , with install and{' '}
                <a rel="noreferrer" target="_blank" href={links.flasher}>
                    firmware flash
                </a>{' '}
                pages. My profile is at{' '}
                <a rel="noreferrer" target="_blank" href={links.github}>
                    github.com/real-CAK3D
                </a>
                .
            </p>
            <br />
            {projectCategories.map((cat) => (
                <React.Fragment key={cat}>
                    <h3 style={styles.category}>{cat}</h3>
                    {apps
                        .filter((p) => p.category === cat)
                        .map((p) => (
                            <ProjectCard key={p.name} project={p} />
                        ))}
                </React.Fragment>
            ))}
            <br />
            <h2>Toolbox</h2>
            <br />
            <div className="text-block">
                <p>
                    <b>Languages: </b>
                    {skills.languages.join(', ')}
                </p>
                <br />
                <p>
                    <b>Frameworks & tools: </b>
                    {skills.tools.join(', ')}
                </p>
                <br />
                <p>
                    <b>Platforms: </b>
                    {skills.platforms.join(', ')}
                </p>
                <br />
                <p>
                    <b>Services & hosting: </b>
                    {skills.services.join(', ')}
                </p>
                <br />
                <p>
                    <b>Hardware: </b>
                    {skills.hardware.join(', ')}
                </p>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    card: {
        flexDirection: 'column',
        width: '100%',
        boxSizing: 'border-box',
        padding: 16,
        marginBottom: 16,
        border: '2px solid #000',
    },
    cardHeader: {
        justifyContent: 'space-between',
        alignItems: 'baseline',
        flexWrap: 'wrap',
        marginBottom: 8,
    },
    lang: {
        opacity: 0.6,
        textAlign: 'right',
        marginLeft: 16,
    },
    wip: {
        opacity: 0.6,
        fontSize: 14,
    },
    category: {
        marginTop: 8,
        marginBottom: 12,
    },
    links: {
        gap: 24,
        marginTop: 8,
    },
};

export default SoftwareProjects;
