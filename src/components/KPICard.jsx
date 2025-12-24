import React from 'react';
import { Info } from 'lucide-react';

const KPICard = ({ label, value, subtext, definition, trend }) => {
    return (
        <div className="kpi-card">
            <div className="kpi-label">
                {label}
                {definition && (
                    <div title={definition} style={{ display: 'inline-flex', cursor: 'help' }}>
                        <Info size={14} className="info-icon" />
                    </div>
                )}
            </div>
            <div className="kpi-value">{value}</div>
            {subtext && <div className="kpi-trend">{subtext}</div>}
        </div>
    );
};

export default KPICard;
