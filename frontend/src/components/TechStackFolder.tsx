function TechStackFolder() {
    return (
        <>
            <div>
                <div className="w-35 ml-15 h-9 bg-blue-500 text-center [clip-path:polygon(24px_0,calc(100%-24px)_0,100%_100%,0_100%)]">
                    <h1 className="text-white text-3xl pt-1 font-bauhaus">JAVA</h1>
                </div>
                <div className="w-315 2xl:w-400 h-120 bg-blue-500 rounded-xl">
                </div>
            </div>
            
            <div className="absolute top-5">
                <div className="w-35 h-9 ml-50 bg-orange-400 text-center [clip-path:polygon(24px_0,calc(100%-24px)_0,100%_100%,0_100%)]">
                    <h1 className="text-white text-3xl pt-1 font-bauhaus">.NET</h1>
                </div>
                <div className="w-315 2xl:w-400 h-120 bg-orange-400 rounded-xl">
                </div>
            </div>

            <div className="absolute top-10">
                <div className="w-40 h-9 ml-90 bg-red-600 text-center [clip-path:polygon(24px_0,calc(100%-24px)_0,100%_100%,0_100%)]">
                    <h1 className="text-white text-3xl pt-1 font-bauhaus">React.jr</h1>
                </div>
                <div className="w-315 2xl:w-400 h-120 bg-red-600 rounded-xl">
                </div>
            </div>

            <div className="absolute top-15">
                <div className="w-35 h-9 ml-130 bg-red-800 text-center [clip-path:polygon(24px_0,calc(100%-24px)_0,100%_100%,0_100%)]">
                    <h1 className="text-white text-3xl pt-1 font-bauhaus">SQL</h1>
                </div>
                <div className="w-315 2xl:w-400 h-120 bg-red-800 rounded-xl">
                </div>
            </div>
        </>
    )
}

export default TechStackFolder;