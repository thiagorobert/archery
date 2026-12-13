import React from 'react';
import styled from 'styled-components';
import { LocalDataSection } from '../../components/LocalDataSection';
import { assetUrl } from '../../utils/assetUrl';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`;

const Panel = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`;

const Close = styled.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`;

const Links = styled.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`;

/** The darts menu: backup and import of this device's data, About */
export const DartsMenu: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <Overlay onClick={onClose} data-testid="darts-menu">
    <Panel onClick={(e) => e.stopPropagation()}>
      <Header>
        <Title>Darts</Title>
        <Close
          onClick={onClose}
          aria-label="Close"
          data-testid="darts-menu-close"
        >
          ×
        </Close>
      </Header>
      <LocalDataSection />
      <Links>
        <a href={assetUrl('/about/')} data-testid="about-link">
          About
        </a>
        {/* The archery app is next door: /darts/../archery/ */}
        <a href={assetUrl('/../archery/')} data-testid="archery-link">
          Archery app
        </a>
      </Links>
    </Panel>
  </Overlay>
);
