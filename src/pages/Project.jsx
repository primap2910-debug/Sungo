import './Project.css';

import project1 from '../assets/img/project.jpg';
import project2 from '../assets/img/project2.jpg';
import project3 from '../assets/img/project3.jpg';
import project4 from '../assets/img/project4.jpg';
import project5 from '../assets/img/project5.jpg';
import project6 from '../assets/img/project6.jpg';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';

function Project() {
  return (
    <>
      <ProContact/>
    </>
  );
}

function ProContact(){
  return(
    <>
    <Breadcrumbs title="Project" />
    <ProjectArea/>
    </>
  )
}

function ProjectArea(){
  return(
    <>
      <section className="project-area">
        <div className="project-container">
          <div className="project-card">
            <div className="project-img">
              <img src={project1} alt="Solar Power" />
            </div>
            <div className="project-content">
              <span className="category">Solar Power</span>
              <h3 className="title">EcoHarbor</h3>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src={project2} alt="Wind Energy" />
            </div>
            <div className="project-content">
              <span className="category">Wind Energy</span>
              <h3 className="title">Wind Energy</h3>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src={project3} alt="Geothermal Energy" />
            </div>
            <div className="project-content">
              <span className="category">Geothermal Energy</span>
              <h3 className="title">HelioHarbor Dynamics</h3>
            </div>
          </div>
        </div>

        <div className="project-container">
          <div className="project-card">
            <div className="project-img">
              <img src={project4} alt="Solar Power" />
            </div>
            <div className="project-content">
              <span className="category">Solar Power</span>
              <h3 className="title">EcoHarbor</h3>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src={project5} alt="Wind Energy" />
            </div>
            <div className="project-content">
              <span className="category">Wind Energy</span>
              <h3 className="title">Wind Energy</h3>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src={project6} alt="Geothermal Energy" />
            </div>
            <div className="project-content">
              <span className="category">Geothermal Energy</span>
              <h3 className="title">HelioHarbor Dynamics</h3>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default Project;