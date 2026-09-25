import React, { createContext, useContext, useState } from 'react';
import {
  BULDHANA_FACILITIES,
  BULDHANA_VILLAGES,
  BULDHANA_ANALYTICS
} from '../data/buldhanaData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [selectedVillageId, setSelectedVillageId] = useState('vlg-bld-529243'); // Afjalpur default
  const [selectedFacilityId, setSelectedFacilityId] = useState('fac-bld-01'); // District Hospital Buldhana default
  const [selectedDistrict, setSelectedDistrict] = useState('Buldhana District');
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [facilityTypeFilter, setFacilityTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All Services');

  // Modals & Drawers
  const [facilityModalData, setFacilityModalData] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'High Distance Warning',
      message: 'Baseline GIS analysis identifies priority underserved villages exceeding 8 km distance buffer.',
      type: 'warning',
      timestamp: '10 min ago',
      read: false
    },
    {
      id: 'notif-2',
      title: 'GIS Analysis Recomputed',
      message: 'Spatial distance matrix computed for 1,417 Buldhana villages against 8 baseline facilities.',
      type: 'info',
      timestamp: '45 min ago',
      read: false
    },
    {
      id: 'notif-3',
      title: 'Baseline Data Loaded',
      message: 'Official Buldhana District facility-level coordinates and village dataset active.',
      type: 'success',
      timestamp: '2 hours ago',
      read: true
    }
  ]);

  const selectedVillage = BULDHANA_VILLAGES.find(v => v.id === selectedVillageId) || BULDHANA_VILLAGES[0];
  const selectedFacility = BULDHANA_FACILITIES.find(f => f.id === selectedFacilityId) || BULDHANA_FACILITIES[0];

  const openFacilityModal = (facility) => {
    setFacilityModalData(facility);
  };

  const closeFacilityModal = () => {
    setFacilityModalData(null);
  };

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const navigateToTab = (tab, entityId = null, entityType = null) => {
    setCurrentTab(tab);
    if (entityType === 'village' && entityId) {
      setSelectedVillageId(entityId);
    } else if (entityType === 'facility' && entityId) {
      setSelectedFacilityId(entityId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        currentTab,
        setCurrentTab: navigateToTab,
        selectedVillageId,
        setSelectedVillageId,
        selectedFacilityId,
        setSelectedFacilityId,
        selectedVillage,
        selectedFacility,
        selectedDistrict,
        setSelectedDistrict,
        searchQuery,
        setSearchQuery,
        facilityTypeFilter,
        setFacilityTypeFilter,
        statusFilter,
        setStatusFilter,
        serviceFilter,
        setServiceFilter,
        facilityModalData,
        openFacilityModal,
        closeFacilityModal,
        reportModalOpen,
        setReportModalOpen,
        notificationDrawerOpen,
        setNotificationDrawerOpen,
        notifications,
        markAllNotificationsRead,
        unreadCount,
        villages: BULDHANA_VILLAGES,
        facilities: BULDHANA_FACILITIES,
        districtMetrics: BULDHANA_ANALYTICS.DISTRICT_METRICS
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
