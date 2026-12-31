// Generado por scripts/crear-rutas-casos.mjs. No editar a mano: agrega o quita archivos de caso y vuelve a correrlo.
import type { CasoSpec } from "./armar";
import { caso as abacosFiducia360 } from "./abacos-fiducia-360";
import { caso as abbottGestionParaMedicos } from "./abbott-gestion-para-medicos";
import { caso as afloraCicloDeGestionDeProyectos } from "./aflora-ciclo-de-gestion-de-proyectos";
import { caso as agenciaAteneaTodosALaU } from "./agencia-atenea-todos-a-la-u";
import { caso as alcaldiaDeCaliEscuelaDeBuenGobierno } from "./alcaldia-de-cali-escuela-de-buen-gobierno";
import { caso as astrazenecaInsuficienciaCardiaca } from "./astrazeneca-insuficiencia-cardiaca";
import { caso as bidPoliticasPublicasProductividad } from "./bid-politicas-publicas-productividad";
import { caso as camaraColomboJaponesaRutaAJapon } from "./camara-colombo-japonesa-ruta-a-japon";
import { caso as clinicaShaioIaProfesionalesSalud } from "./clinica-shaio-ia-profesionales-salud";
import { caso as colombiaProductivaSostenibilidad } from "./colombia-productiva-sostenibilidad";
import { caso as colsubsidioUniandesGobiernoCorporativo } from "./colsubsidio-uniandes-gobierno-corporativo";
import { caso as drcEmprendimientoYEmpleabilidad } from "./drc-emprendimiento-y-empleabilidad";
import { caso as fundacionSantaFeLactanciaYRelactancia } from "./fundacion-santa-fe-lactancia-y-relactancia";
import { caso as fundacionSantaFeLeucemiaLinfoblastica } from "./fundacion-santa-fe-leucemia-linfoblastica";
import { caso as fundacionSantaFePrevencionDeFracturas } from "./fundacion-santa-fe-prevencion-de-fracturas";
import { caso as hypnosVideoUsoCojin } from "./hypnos-video-uso-cojin";
import { caso as juntosPorLaTransparenciaIntegridadPublica } from "./juntos-por-la-transparencia-integridad-publica";
import { caso as merckHipotiroidismo360 } from "./merck-hipotiroidismo-360";
import { caso as novartisEspondiloartritis } from "./novartis-espondiloartritis";
import { caso as novoNordiskObesidadYHemofilia } from "./novo-nordisk-obesidad-y-hemofilia";
import { caso as operacionSonrisaCuentaConmigo } from "./operacion-sonrisa-cuenta-conmigo";
import { caso as parqueAraucoInduccionSeguridad } from "./parque-arauco-induccion-seguridad";
import { caso as pmiBogotaRutaDeAprendizajeCongreso } from "./pmi-bogota-ruta-de-aprendizaje-congreso";
import { caso as ramaJudicialInteligenciaArtificial } from "./rama-judicial-inteligencia-artificial";
import { caso as sanofiEducacionMedica } from "./sanofi-educacion-medica";
import { caso as secretariaCulturaBogotaCursosVirtuales } from "./secretaria-cultura-bogota-cursos-virtuales";
import { caso as undpIaYProcesosLegislativos } from "./undp-ia-y-procesos-legislativos";
import { caso as uniandesEstrategiaYAnalisisDeDatos } from "./uniandes-estrategia-y-analisis-de-datos";
import { caso as uniandesRiesgoCardiovascular } from "./uniandes-riesgo-cardiovascular";
import { caso as vasquezKennedySieteCursosVirtuales } from "./vasquez-kennedy-siete-cursos-virtuales";

/** Todos los casos con página propia, del más reciente al más antiguo. */
export const CASOS: CasoSpec[] = ([abacosFiducia360, abbottGestionParaMedicos, afloraCicloDeGestionDeProyectos, agenciaAteneaTodosALaU, alcaldiaDeCaliEscuelaDeBuenGobierno, astrazenecaInsuficienciaCardiaca, bidPoliticasPublicasProductividad, camaraColomboJaponesaRutaAJapon, clinicaShaioIaProfesionalesSalud, colombiaProductivaSostenibilidad, colsubsidioUniandesGobiernoCorporativo, drcEmprendimientoYEmpleabilidad, fundacionSantaFeLactanciaYRelactancia, fundacionSantaFeLeucemiaLinfoblastica, fundacionSantaFePrevencionDeFracturas, hypnosVideoUsoCojin, juntosPorLaTransparenciaIntegridadPublica, merckHipotiroidismo360, novartisEspondiloartritis, novoNordiskObesidadYHemofilia, operacionSonrisaCuentaConmigo, parqueAraucoInduccionSeguridad, pmiBogotaRutaDeAprendizajeCongreso, ramaJudicialInteligenciaArtificial, sanofiEducacionMedica, secretariaCulturaBogotaCursosVirtuales, undpIaYProcesosLegislativos, uniandesEstrategiaYAnalisisDeDatos, uniandesRiesgoCardiovascular, vasquezKennedySieteCursosVirtuales] as CasoSpec[]).sort((a, b) => b.anio - a.anio || a.cliente.localeCompare(b.cliente, "es"));
