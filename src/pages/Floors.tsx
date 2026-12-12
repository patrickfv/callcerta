import source from "@/source.json";

function Floors() {

  return (
    <>
        <img
            alt="Banco"
            src={source.Maps[0].floors[0].path}
        />
    </>
  )
}

export default Floors;
