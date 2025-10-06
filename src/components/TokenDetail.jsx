import React from 'react';
import { useSelector } from 'react-redux';
import { formatNumber } from '../utils/funcs';
import './style.css';

const TokenDetail = () => {
  const selectedToken = useSelector((state) => state.tokenReducer.selectedToken);

  if (!selectedToken) {
    return (
      <div className="token-detail-container">
        <div className="token-detail-placeholder">
          <p>Select a token to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="token-detail-container">
      <div className="token-detail-header">
        <img
          src={selectedToken.logo ? 
            `https://assets.thetatoken.org/tokens/${selectedToken.logo}` : 
            `https://via.placeholder.com/40`}
          alt={selectedToken.symbol}
          className="token-logo"
        />
        <h2>{selectedToken.name} ({selectedToken.symbol})</h2>
      </div>
      
      <div className="token-detail-info">
        <div className="info-row">
          <span className="info-label">Price:</span>
          <span className="info-value">${selectedToken.derivedUSD}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Market Cap:</span>
          <span className="info-value">${formatNumber(selectedToken.tradeVolumeUSD * 1)}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Liquidity:</span>
          <span className="info-value">${formatNumber(selectedToken.totalLiquidityUSD * 1)}</span>
        </div>
        <div className="info-row">
          <span className="info-label">24h Volume:</span>
          <span className="info-value">${formatNumber(selectedToken.tradeVolume * 1)}</span>
        </div>
        <div className="info-row">
          <span className="info-label">24h Change:</span>
          <span className="info-value" style={{ color: selectedToken.volume24HrsETH > 0 ? '#449782' : '#ff6b6b' }}>
            {((selectedToken.volume24HrsETH * 1) / (selectedToken.tradeVolumeETH * 1) * 100).toFixed(2)}%
          </span>
        </div>
        <div className="info-row">
          <span className="info-label">Token Address:</span>
          <span className="info-value token-address">{selectedToken.id}</span>
        </div>
      </div>
    </div>
  );
};

export default TokenDetail;
