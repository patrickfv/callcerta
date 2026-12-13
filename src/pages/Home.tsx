import source from "@/source.json";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container py-4">
      <section className="row g-4">
      {
        source.Maps.map((eachMap, idx) => {
          return (
              <article key={idx} className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100 shadow-sm" style={{ cursor: "pointer" }}>

                <Link to={`map/${idx}`}>
                <img src={eachMap.thumb} alt={`thumb_${eachMap.name}`} className="card-img-top" loading="lazy"
                style={{
                  width: '100%',
                  aspectRatio: (4 / 3),
                  objectFit: 'cover',
                }}/>
                </Link>

                <div className="card-body py-2">
                  <p className="card-text small fw-semibold mb-0">
                    {eachMap.name}
                  </p>
                </div>

                </div>
              </article>
          );
        })
      }
      </section>
    </div>
  )
}

export default Home;
