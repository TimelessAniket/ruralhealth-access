import React, { createContext, useContext, useState } from 'react';
import { RURAL_VILLAGES, getVillageById } from '../data/villagesData';
import { HEALTHCARE_FACILITIES, getFacilityById } from '../data/facilitiesData';
import { DISTRICT_METRICS } from '../data/analyticsData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [selectedVillageId, setSelectedVillageId] = useState('vlg-1'); // Rampur default
  const [selectedFacilityId, setSelectedFacilityId] = useState('fac-1'); // Devgad CHC default
  const [selectedDistrict, setSelectedDistrict] = useState('Devgad Rural District (Demo Block)');
  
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
      message: '3 villages (Morbe, Khadki, Navli) exceed the 8 km standard access buffer.',
      type: 'warning',
      timestamp: '10 min ago',
      read: false
    },
    {
      id: 'notif-2',
      title: 'GIS Analysis Recomputed',
      message: 'Spatial travel friction layer updated with latest seasonal monsoon road conditions.',
      type: 'info',
      timestamp: '45 min ago',
      read: false
    },
    {
      id: 'notif-3',
      title: 'Facility Service Update',
      message: 'Devgad CHC activated upgraded e-Sanjeevani Tele-consultation terminal.',
      type: 'success',
      timestamp: '2 hours ago',
      read: true
    }
  ]);

  const selectedVillage = getVillageById(selectedVillageId);
  const selectedFacility = getFacilityById(selectedFacilityId);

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
        villages: RURAL_VILLAGES,
        facilities: HEALTHCARE_FACILITIES,
        districtMetrics: DISTRICT_METRICS
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
