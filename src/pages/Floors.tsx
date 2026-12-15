import source from "@/source.json";

import { useParams } from "react-router-dom";
import ModalZoom from "@/pages/components/modal";
import { useState } from "react";

type FloorNameOptions = {
  [key: string]: string;
}

const Floorname: FloorNameOptions = {
  '-1': 'Subsolo',
  '0': 'Térreo',
  '1': '1º andar',
  '2': '2º andar'
}

function Floors() {
  const { idx } = useParams();

  const [modalShow, setModalShow] = useState(false);
  const [modalImageSelected, setImageSelected] = useState({path: '', name: '',});

  return (
    <div className="container-fluid container-xl py-3 px-2 px-sm-3 px-md-4">
      <ModalZoom floor={modalImageSelected} show={modalShow} onHide={() => setModalShow(false)} />
      <div className="row g-2 g-sm-3 g-lg-4">
        {
          source.Maps[Number(idx)].floors.map((floor, idxf) => {
            return (
              <div key={idxf} className="col-6 col-lg-4" onClick={() =>{ setModalShow(true); setImageSelected({ path: floor.path, name: Floorname[floor.floor] })}}>
                <figure className="bp-item m-0" role="button" tabIndex={idxf}>
                  <img
                      alt={`floor-${idxf}`}
                      src={floor.path}
                      loading="lazy"
                      className="card-img-top"
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        objectFit: "fill",
                        backgroundColor: "#0f172a",
                        borderRadius: '6px',
                        transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                        border: 0,
                        backgroundSize: 'cover'
                      }}
                      />
                  <div className="card-body py-2 px-2 px-sm-3">
                  <p className="card-text small fw-semibold mb-0 text-truncate">
                    {Floorname[floor.floor]}
                  </p>
                  </div>
                </figure>
              </div>
            );
          })
        }
      </div>
    </div>
  )
}

export default Floors;
