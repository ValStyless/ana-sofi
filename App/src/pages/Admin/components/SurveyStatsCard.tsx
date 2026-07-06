import React from "react";
import { SurveyStats, User } from "../../../types/admin";
import { useSurveyStats } from "../../../hooks/useSurveyStats";

// Importamos las piezas visuales (las crearemos en el siguiente paso)
import MediaImpactCard from "./Stats/MediaImpactCard";
import AgeDemographicsCard from "./Stats/AgeDemographicsCard";
import TerritorialCoverageCard from "./Stats/TerritorialCoverageCard";
import AgeUsersModal from "./Modals/AgeUsersModal";
import ZoneDetailsModal from "./Modals/ZoneDetailsModal";

interface SurveyStatsCardProps {
  surveyStats: SurveyStats;
  totalVotes: number;
  getPercentage: (votes: number) => number;
  zoneStats?: Record<string, number>;
  users?: User[];
  ageDistribution?: Record<string, number>;
}

export default function SurveyStatsCard(props: SurveyStatsCardProps) {
  // Inicializamos nuestro hook de lógica
  const statsLogic = useSurveyStats(props.users, props.ageDistribution, props.zoneStats);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch font-mono">
      
      {/* 1. Tarjeta de Redes Sociales */}
      <MediaImpactCard 
        surveyStats={props.surveyStats} 
        totalVotes={props.totalVotes} 
        getPercentage={props.getPercentage} 
      />

      {/* 2. Tarjeta de Edades */}
      <AgeDemographicsCard 
        ageStats={statsLogic.ageStats} 
        ageTotal={statsLogic.ageTotal} 
        setActiveAgeModal={statsLogic.setActiveAgeModal} 
      />

      {/* 3. Tarjeta de Zonas Territoriales */}
      <TerritorialCoverageCard 
        totalZone={statsLogic.totalZone} 
        topZone={statsLogic.topZone} 
        bgStyle={statsLogic.bgStyle} 
        setShowZoneModal={statsLogic.setShowZoneModal} 
      />

      {/* --- MODALES --- */}
      <AgeUsersModal logic={statsLogic} />
      <ZoneDetailsModal logic={statsLogic} />

    </div>
  );
}