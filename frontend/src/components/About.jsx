import Gallery from "./Gallery";
import { profile, photos } from "../data/personal";
export default function About() {
  return (
    <section id="about" className="tinted" tabIndex="-1">
      <div className="wrap section biography">
        {photos.length ? (
          <Gallery />
        ) : (
          <figure className="print">
            <div>
              <img
                src={import.meta.env.BASE_URL + "images/dusk.svg"}
                alt="An illustration of a camera overlooking the lake at dusk"
                width="520"
                height="472"
                loading="lazy"
              />
            </div>
            <figcaption>Upper Lake, Bhopal · An illustrated study</figcaption>
          </figure>
        )}
        <div>
          <div className="heading">
            <small>02 / About me</small>
            <h2>
              Behind the <em>lens</em>
            </h2>
          </div>
          <p>
            I’m Garv, a Computer Science and AI student in Bhopal. I like
            tracing a feature from the first click through the API and back to
            the screen.
          </p>
          <p>
            Java and Spring Boot are where I spend much of my time. Machine
            learning and creative coding give me other ways to explore the same
            question. How do you make complex information easier to see?
          </p>
          <p>
            Outside the editor, I’m usually taking photographs or playing
            badminton.
            <br />
            <a href={profile.photography}>
              View my photography on Google Drive ↗
            </a>
          </p>
          <div className="degree">
            <strong>{profile.college}</strong> · {profile.location}
            <br />
            {profile.degree}
            <br />
            Expected graduation · {profile.graduation}
          </div>
        </div>
      </div>
    </section>
  );
}
