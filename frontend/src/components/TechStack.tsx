import TechStackFolder from "./TechStackFolder";

 function TechStack(){

    return (
        <>
            <div className="mt-20 items-center ">
                <h1 className="ml-40 font-simsung blur-xs font-medium tracking-tighter text-[330px]">
                    TECH-STACK
                </h1>
                <div className="ml-35 absolute top-175">
                    <TechStackFolder />
                </div>
            </div>
        </>
    )
}

export default TechStack;