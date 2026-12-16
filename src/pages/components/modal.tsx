import { Container, Row, Modal, Button, Col, Image } from 'react-bootstrap';
import { TransformWrapper, TransformComponent, useControls } from 'react-zoom-pan-pinch';

type ModalZoomProps = {
    show: boolean,
    onHide: () => void,
    floor: FloorProps,
}

type FloorProps = {
    path: string,
    name: string,
}

function Controls() {
    const { zoomIn, zoomOut, resetTransform } = useControls();
    return (
        <Container className='justify-fluid tools'>
            <Row>
                <Col xs={6} md={4}>
                    <Button variant="secondary" onClick={() => zoomOut()}>{'Zoom -'}</Button>
                </Col>
                <Col xs={6} md={4}>
                    <Button variant="primary" onClick={() => resetTransform()}>{'Zoom Reset'}</Button> 
                </Col>
                <Col xs={6} md={4}>
                    <Button variant="secondary" onClick={() => zoomIn()}>{'Zoom +'}</Button> 
                </Col>
            </Row>
        </Container>
    );
}

function ModalZoom(props: ModalZoomProps) {

    return (
        <TransformWrapper initialScale={1}>
        <Modal {...props}
        size="lg"
        fullscreen={true}
        aria-labelledby="contained-modal-title-vcenter"
        centered
        animation={true}>
            <Modal.Header closeButton>
            <Modal.Title>{ props.floor.name }</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                    <TransformComponent>
                    <Image
                        fluid
                        alt={`view-${props.floor.name}`}
                        src={props.floor.path}
                        loading="lazy"
                        />
                    </TransformComponent>
                </Modal.Body>
                <Modal.Footer>
                    <Controls />
                </Modal.Footer>
            </Modal>
        </TransformWrapper> 
    );
}

export default ModalZoom;