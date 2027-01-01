import './App.css'
import Projects from './components/Projects'
import TechStack from './components/TechStack'

function App() {

  return (
    <div className="mt-4 ml-4">
      <section>
        <div className="flex text-xl border-1 border-red-500">
          <div className="flex gap-3">
            <h1 className="font-bauhaus text-red-600 underline">
              PROJECTS
            </h1>
            <h1 className="font-bauhaus text-blue-600 underline">
              CONTACT ME
            </h1>
          </div>
          <div className="ml-auto">
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-github"></i>
          </div>
      </div>
      </section>
      <section>
        <div className="flex ml-40 mt-20">
          <div className="font-simsung font-semibold text-5xl text-wrap  w-1/6">
            NTSIKA GQOKOMA
          </div>
          <div className="border h-0 w-1/2 mt-15"/>
          <div className="font-simsung font-semibold text-5xl text-right text-wrap ml-auto mr-40">
            FULL-STACK 
            SOFTWARE DEVELOPER
          </div>
        </div>
        <div className="font-simsunb mx-40 mt-5">
          I'm a <b className="font-bernard font-medium text-orange-400 text-lg">Junior Software Developer</b> specialising in backend engineering with <b className="font-bernard font-medium text-lg text-red-500">.NET, Java</b> and modern frontend development with <b className="font-bernard font-medium text-lg text-blue-500">React.js</b>. 
          With a year of professional experience, I have developed and contributed to scalable software systems, building robust backend architectures and intuitive, high-quality user interfaces that align with business requirements. 
          I reside in <b className="font-bernard font-medium text-orange-400">Johannesburg,</b> <b className="font-bernard font-medium text-red-600">South Africa</b> I bring a strong understanding of software development principles, problem-solving, and writing clean, maintainable code, with a focus on delivering efficient and reliable solutions. 
        </div>
      </section>
      <section>
        <TechStack />
      </section>
      <section className="mt-150">
        <Projects />
      </section>
    </div>
  )
}

export default App
