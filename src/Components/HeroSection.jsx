const HeroSection = () => {
    const openFile = () => {
        window.open("https://www.linkedin.com/in/vikas-sharma-60712425b", "_blank");
    }
    const openResume = () => {
        window.open("https://www.folder:///C:/Users/akash/Downloads/VIKAS_RESUME.pdf", "_blank");
    } 

    return(
        <div className="flex items-center justify-between p-8">
            <div>
                <span className="text-blue-500 text-sm">Wellcome to my site</span>
                <h1 className="text-blue-500 text-4xl font-medium leading-tight mt-2">Hi I, AM Vikas Sharma,a <br /><span className="text-blue-600 text-4xl"> Website Developer </span></h1>
                <span className="text-gray-600 flex max-w-3xl mt-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure et aut ipsum dignissimos aperiam. Eaque quas animi totam accusamus quis? Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis ducimus dignissimos, quisquam beatae qui rerum voluptas. Dignissimos numquam delectus aspernatur.</span>
            
            <div className="flex gap-4 mt-8">
                <button onClick={openFile} className="bg-blue-500 text-white rounded-md shadow px-6 py-2 cursor-pointer hover:bg-blue-700">Hire Me</button>
                <button onClick={openResume} className="bg-blue-500 text-white rounded-md shadow px-6 py-2 cursor-pointer hover:bg-blue-700">View Resume</button>
            </div>
            </div>
            <div className="mt-18">
                <img src="https://img.freepik.com/free-vector/error-404-concept-landing-page_52683-18633.jpg?semt=ais_hybrid&w=740&q=80" className="h-120 w-120" alt="img" />
            </div>
        </div>
    )
}
export default HeroSection;