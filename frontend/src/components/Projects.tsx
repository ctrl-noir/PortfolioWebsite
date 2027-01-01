import ProjectBlocks from "./ProjectBlocks";

function Projects() {
    return (
        <div className="">
            <h1 className="text-center font-simsung blur-xs font-medium tracking-tighter text-[270px] 2xl:text-[330px]">
                PROJECTS
            </h1>
            <div className="left-1/2 -translate-x-1/2 absolute 2xl:top-450 top-400">
                <ProjectBlocks />
            </div>
            <div className="font-simsunb text-center mt-80">
                Projects made with purpose
            </div>
        </div>
    )
}

export default Projects;