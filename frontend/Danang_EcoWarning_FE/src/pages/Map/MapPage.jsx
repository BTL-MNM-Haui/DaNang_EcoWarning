import React, { useState } from "react";

import "./MapPage.scss";
import TrackAsiaMap from "../../components/map/TrackAsiaMap";
import SearchBar from "../../components/common/SearchBar";
import ProfilePanel from "../../components/map/ProfilePanel";
import AssetSelector from "../../components/map/AssetSelector";

const MapPage = () => {
  const VITE_TRACKASIA_API_KEY = import.meta.env.VITE_TRACKASIA_API_KEY;
  const [selectedAssetId, setSelectedAssetId] = useState(null);
  const [selectedAssetType, setSelectedAssetType] = useState("");

  return (
    <div className="map-page-layout">
      <div className="map-container">
        <AssetSelector
          value={selectedAssetType}
          onChange={setSelectedAssetType}
        />

        <TrackAsiaMap
          apiKey={VITE_TRACKASIA_API_KEY}
          assetType={selectedAssetType}
          onMarkerClick={setSelectedAssetId}
          selectedAssetId={selectedAssetId}
        />
      </div>

      <ProfilePanel
        assetId={selectedAssetId}
        onClose={() => setSelectedAssetId(null)}
      />
    </div>
  );
};
export default MapPage;
