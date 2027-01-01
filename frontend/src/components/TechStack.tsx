import TechStackFolder from "./TechStackFolder";

 function TechStack(){

    return (
        <>
            <div className="2xl:mt-20 items-center ">
                <h1 className="text-center font-simsung blur-xs font-medium tracking-tighter text-[270px] 2xl:text-[330px]">
                    TECH-STACK
                </h1>
                <div className="left-1/2 -translate-x-1/2 absolute 2xl:top-175 top-145">
                    <TechStackFolder />
                </div>
            </div>
        </>
    )
}

export default TechStack;