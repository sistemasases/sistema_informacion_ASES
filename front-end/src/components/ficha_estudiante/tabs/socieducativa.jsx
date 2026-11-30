import React, {useState} from 'react';
import {Container, Row, Col} from "react-bootstrap";
import Modal from 'react-bootstrap/Modal';
import { Button} from "react-bootstrap";
import Desplegable_item from "./desplegable_Item";
import { desencriptar } from '../../../modulos/utilidades_seguridad/utilidades_seguridad.jsx';

const Socieducativa = (props) =>{

    const[switchChecked, setChecked] = useState(false);
    const handleChange = () => setChecked(!switchChecked);

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [state,set_state] = useState({
        data_user : props.data_user_socioedu,
      })







const [activeTabIndex, setActiveTabIndex] = useState(
  state.data_user && state.data_user.length > 0 ? state.data_user[0]['nombre'] : ''
);
const activeTab = (index)=> 
{
    index === activeTabIndex ?
    (setActiveTabIndex(0))
    :
    setActiveTabIndex(index)
}

const userRole = desencriptar(sessionStorage.getItem('rol'));

    return (
        <>{ userRole === 'vcd_academico' || userRole === 'DIR_PROGRAMA' || userRole === 'DIRECTOR_ACADEMICO' ? <></> : 
        <Container className="socioeducativa_container">
        <Row className="socioeducativa_seguimientos_pares">Seguimientos de pares</Row>
            {props.tiene_datos_cargados?
                (
                    <Row className="socioeducativa_fondo" >

                        { state.data_user.map((item, index) => 
                        <Row>
                            <Col className={item[0]['nombre'] === activeTabIndex ? "periodo_asignaciones open" : "periodo_asignaciones"}>
                                <Row className="periodo_asignaciones_seleccionar" onClick={() => activeTab(item[0]['nombre'])}>
                                    <Col className="periodo_asignaciones_seleccionar_text" >
                                        <Row className="periodo_asignaciones_seleccionar_hover">
                                            <Col  className="col_periodo_asignaciones_seleccionar_text" > 
                                                    {item[0]['nombre']}
                                                    {
                                                        item[0]['nombre'] === activeTabIndex ?
                                                        (
                                                                <i class="bi bi-chevron-up"></i>
                                                        )   
                                                        :
                                                        (
                                                                <i class="bi bi-chevron-down"></i>
                                                        )
                                                    }
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                                <Row className="periodo_asignaciones_contenido">
                                    {/* Estado del periodo */}
                                    <Desplegable_item key={0} item={item[0]} />

                                    {/* Seguimientos individuales */}
                                    <div className="seguimiento_section_header">
                                        <i className="bi bi-journal-text"></i>
                                        SEGUIMIENTO INDIVIDUAL ({item.filter((i, idx) => idx > 0 && i.hora_inicio).length})
                                    </div>
                                    {item.filter((i, idx) => idx > 0 && i.hora_inicio).length > 0
                                        ? item.filter((i, idx) => idx > 0 && i.hora_inicio).map((seg, idx) => (
                                            <Desplegable_item key={`seg-${idx}`} item={seg} />
                                        ))
                                        : <div className="seccion_seguimientos_vacia">Sin seguimientos en este período</div>
                                    }

                                    {/* Inasistencias */}
                                    <div className="inasistencia_section_header">
                                        <i className="bi bi-calendar-x"></i>
                                        INASISTENCIA ({item.filter((i, idx) => idx > 0 && !i.hora_inicio && !i.nombre).length})
                                    </div>
                                    {item.filter((i, idx) => idx > 0 && !i.hora_inicio && !i.nombre).length > 0
                                        ? item.filter((i, idx) => idx > 0 && !i.hora_inicio && !i.nombre).map((inas, idx) => (
                                            <Desplegable_item key={`inas-${idx}`} item={inas} />
                                        ))
                                        : <div className="seccion_seguimientos_vacia">Sin inasistencias en este período</div>
                                    }
                                </Row>
                            </Col>
                        </Row>

                        ) }
                    </Row>
                )
                :
                (
                    <Row></Row>
                )
            }



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                <Modal.Title>Importante</Modal.Title>
                </Modal.Header>
                <Modal.Body>Seleccione un estudiante.</Modal.Body>
                <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Close
                </Button>
                </Modal.Footer>
            </Modal>
            
    </Container>
    }</>
    )
}

export default Socieducativa 