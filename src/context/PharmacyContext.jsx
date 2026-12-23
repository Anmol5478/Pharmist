import { createContext, useContext, useState, useEffect } from 'react'

const PharmacyContext = createContext(null)

const STORAGE_KEY = 'up-fsda-pharmacy-data'

const defaultData = {
  pharmacy: {
    name: 'Arogya Medical Store',
    licenceNumber: 'UP/DL/20/21/12345',
    licenceForms: 'Form 20 & Form 21',
    licenceHolder: 'Rajesh Kumar Sharma',
    premisesAddress: 'Shop No. 12, Main Market, Civil Lines, Lucknow, Uttar Pradesh – 226001',
    phone: '+91 98765 43210',
    email: 'arogyamedical@email.com',
    gstin: '09ABCDE1234F1Z5',
    isHospitalPharmacy: false,
    websiteUrl: window.location.origin,
    lastUpdated: new Date().toISOString().slice(0, 10),
  },
  pharmacist: {
    name: 'Dr. Priya Verma',
    registrationNumber: 'UPPC/REG/2018/04567',
    photo: '', // base64 or url
    qualification: 'B.Pharm',
  },
  stock: [
    {
      id: '1',
      brandName: 'Crocin Advance',
      genericName: 'Paracetamol',
      manufacturer: 'GSK',
      pack: '15 tablets',
      strength: '500 mg',
      batchNo: 'CR2401',
      expiry: '2027-06',
      quantity: 120,
      mrp: 30.0,
      ptr: 18.5,
      ptc: 28.0,
      inStock: true,
    },
    {
      id: '2',
      brandName: 'Augmentin 625',
      genericName: 'Amoxicillin + Clavulanic Acid',
      manufacturer: 'GSK',
      pack: '10 tablets',
      strength: '625 mg',
      batchNo: 'AG2412',
      expiry: '2027-03',
      quantity: 45,
      mrp: 210.0,
      ptr: 145.0,
      ptc: 195.0,
      inStock: true,
    },
    {
      id: '3',
      brandName: 'Allegra 120',
      genericName: 'Fexofenadine',
      manufacturer: 'Sanofi',
      pack: '10 tablets',
      strength: '120 mg',
      batchNo: 'AL2388',
      expiry: '2026-11',
      quantity: 8,
      mrp: 185.0,
      ptr: 120.0,
      ptc: 170.0,
      inStock: true,
    },
    {
      id: '4',
      brandName: 'Insulin Human',
      genericName: 'Insulin',
      manufacturer: 'Biocon',
      pack: '10 ml vial',
      strength: '40 IU/ml',
      batchNo: 'IN2501',
      expiry: '2027-01',
      quantity: 20,
      mrp: 450.0,
      ptr: 310.0,
      ptc: 420.0,
      inStock: true,
    },
    {
      id: '5',
      brandName: 'Dolo 650',
      genericName: 'Paracetamol',
      manufacturer: 'Micro Labs',
      pack: '15 tablets',
      strength: '650 mg',
      batchNo: 'DL2490',
      expiry: '2027-08',
      quantity: 0,
      mrp: 32.0,
      ptr: 20.0,
      ptc: 30.0,
      inStock: false,
    },
  ],
  credentials: {
    username: 'admin',
    password: 'admin123',
  },
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return structuredClone(defaultData)
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function PharmacyProvider({ children }) {
  const [data, setData] = useState(loadData)
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('up-fsda-auth') === '1'
  )

  useEffect(() => {
    saveData(data)
  }, [data])

  const login = (username, password) => {
    if (
      username === data.credentials.username &&
      password === data.credentials.password
    ) {
      setIsAuthenticated(true)
      sessionStorage.setItem('up-fsda-auth', '1')
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('up-fsda-auth')
  }

  const updatePharmacy = (updates) => {
    setData((d) => ({
      ...d,
      pharmacy: {
        ...d.pharmacy,
        ...updates,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }))
  }

  const updatePharmacist = (updates) => {
    setData((d) => ({
      ...d,
      pharmacist: { ...d.pharmacist, ...updates },
      pharmacy: {
        ...d.pharmacy,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }))
  }

  const updateStock = (items) => {
    setData((d) => ({
      ...d,
      stock: items,
      pharmacy: {
        ...d.pharmacy,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }))
  }

  const addStockItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
      inStock: Number(item.quantity) > 0,
    }
    setData((d) => ({
      ...d,
      stock: [...d.stock, newItem],
      pharmacy: {
        ...d.pharmacy,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }))
  }

  const editStockItem = (id, updates) => {
    setData((d) => ({
      ...d,
      stock: d.stock.map((s) =>
        s.id === id
          ? {
              ...s,
              ...updates,
              inStock: Number(updates.quantity ?? s.quantity) > 0,
            }
          : s
      ),
      pharmacy: {
        ...d.pharmacy,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }))
  }

  const deleteStockItem = (id) => {
    setData((d) => ({
      ...d,
      stock: d.stock.filter((s) => s.id !== id),
      pharmacy: {
        ...d.pharmacy,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }))
  }

  const changePassword = (newPassword) => {
    setData((d) => ({
      ...d,
      credentials: { ...d.credentials, password: newPassword },
    }))
  }

  const resetToDefaults = () => {
    const fresh = structuredClone(defaultData)
    setData(fresh)
    saveData(fresh)
  }

  return (
    <PharmacyContext.Provider
      value={{
        data,
        isAuthenticated,
        login,
        logout,
        updatePharmacy,
        updatePharmacist,
        updateStock,
        addStockItem,
        editStockItem,
        deleteStockItem,
        changePassword,
        resetToDefaults,
      }}
    >
      {children}
    </PharmacyContext.Provider>
  )
}

export function usePharmacy() {
  const ctx = useContext(PharmacyContext)
  if (!ctx) throw new Error('usePharmacy must be used within PharmacyProvider')
  return ctx
}
