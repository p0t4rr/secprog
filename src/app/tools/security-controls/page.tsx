"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Shield,
  Settings,
  Search,
  Filter,
  Download,
  Upload,
  Trash2,
  Plus,
  Edit,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Check,
  X,
  AlertTriangle,
  Info,
  Clock,
  Calendar,
  User,
  Users,
  Building,
  Home,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Server,
  Cloud,
  Key,
  Fingerprint,
  Copy as CopyIcon,
  ShieldCheck,
  RotateCcw,
  History,
  Archive,
  ShieldX,
  ShieldAlert,
  ShieldCheck as ShieldCheckIcon,
  ShieldOff,
  ShieldPlus,
  ShieldMinus,
  ShieldPlus as ShieldPlusIcon,
  ShieldMinus as ShieldMinusIcon,
  RefreshCw,
  ArrowLeft,
  Database,
  XCircle,
  CheckCircle,
  MousePointer,
  Bug,
  FileText,
  Network,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';

interface SecurityConfig {
  id: string;
  featureName: string;
  isEnabled: boolean;
  configData: any;
  pageScope: string;
  userRole: string;
  createdAt: string;
  updatedAt: string;
}

interface SecurityLog {
  id: string;
  action: string;
  featureName: string;
  userId: string;
  timestamp: string;
  details: string;
}

interface SecurityBackup {
  id: string;
  filename: string;
  size: number;
  type: string;
  status: string;
  createdAt: string;
  completedAt?: string;
  tenantId?: string;
}

// Default security features
const defaultSecurityFeatures = [
  {
    id: '1',
    featureName: 'Right Click Protection',
    isEnabled: false,
    configData: { message: 'Right click disabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    featureName: 'F12 Protection',
    isEnabled: false,
    configData: { message: 'Developer tools disabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    featureName: 'Screenshot Protection',
    isEnabled: false,
    configData: { message: 'Screenshots disabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    featureName: 'Copy Protection',
    isEnabled: false,
    configData: { message: 'Copy disabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '5',
    featureName: 'Anti Debugging',
    isEnabled: false,
    configData: { message: 'Debugging disabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '6',
    featureName: 'Watermark Protection',
    isEnabled: false,
    configData: { message: 'Watermark enabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '7',
    featureName: 'Anti Tampering',
    isEnabled: false,
    configData: { message: 'Anti tampering enabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '8',
    featureName: 'Anti Scraping',
    isEnabled: false,
    configData: { message: 'Anti scraping enabled' },
    pageScope: 'global',
    userRole: 'USER',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export default function SecurityControlsPage() {
  const [configs, setConfigs] = useState<SecurityConfig[]>([]);
  const [logs, setLogs] = useState<SecurityLog[]>([]);
  const [backups, setBackups] = useState<SecurityBackup[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [selectedConfigs, setSelectedConfigs] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEnabled, setFilterEnabled] = useState<'all' | 'enabled' | 'disabled'>('all');

  const loadData = async () => {
    setLoading(true);
    try {
      // Try to load from API first
      const response = await fetch('/api/security/config', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setConfigs(data.configs || []);
      } else {
        console.log('API not available, using fallback data');
        // Fallback to localStorage or default data
        const localConfigs = localStorage.getItem('securityConfigs');
        if (localConfigs) {
          setConfigs(JSON.parse(localConfigs));
        } else {
          // Use default features if no local data
          setConfigs(defaultSecurityFeatures);
          localStorage.setItem('securityConfigs', JSON.stringify(defaultSecurityFeatures));
        }
      }

    } catch (err) {
      console.log('Error loading data, using fallback:', err);
      // Fallback to localStorage or default data
      const localConfigs = localStorage.getItem('securityConfigs');
      if (localConfigs) {
        setConfigs(JSON.parse(localConfigs));
      } else {
        // Use default features if no local data
        setConfigs(defaultSecurityFeatures);
        localStorage.setItem('securityConfigs', JSON.stringify(defaultSecurityFeatures));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Toggle security feature
  const toggleFeature = async (featureName: string, isEnabled: boolean) => {
    try {
      setUpdating(featureName);
      
      const response = await fetch('/api/security/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          featureName,
          isEnabled,
          configData: {},
          pageScope: 'global',
          userRole: 'USER'
        }),
      });

      if (response.ok) {
        const result = await response.json();
        toast.success(result.message || `Fitur ${featureName} ${isEnabled ? 'diaktifkan' : 'dinonaktifkan'}`);
        loadData();
      } else {
        // Fallback to localStorage
        const updatedConfigs = configs.map(config => 
          config.featureName === featureName 
            ? { ...config, isEnabled } 
            : config
        );
        setConfigs(updatedConfigs);
        localStorage.setItem('securityConfigs', JSON.stringify(updatedConfigs));
        toast.success(`Fitur ${featureName} ${isEnabled ? 'diaktifkan' : 'dinonaktifkan'} (local mode)`);
      }
    } catch (err) {
      console.log('Error toggling feature, using local mode:', err);
      // Fallback to localStorage
      const updatedConfigs = configs.map(config => 
        config.featureName === featureName 
          ? { ...config, isEnabled } 
          : config
      );
      setConfigs(updatedConfigs);
      localStorage.setItem('securityConfigs', JSON.stringify(updatedConfigs));
      toast.success(`Fitur ${featureName} ${isEnabled ? 'diaktifkan' : 'dinonaktifkan'} (local mode)`);
    } finally {
      setUpdating(null);
    }
  };

  // Bulk actions
  const enableAll = () => {
    selectedConfigs.forEach(configId => {
      const config = configs.find(c => c.id === configId);
      if (config && !config.isEnabled) {
        toggleFeature(config.featureName, true);
      }
    });
  };

  const disableAll = () => {
    selectedConfigs.forEach(configId => {
      const config = configs.find(c => c.id === configId);
      if (config && config.isEnabled) {
        toggleFeature(config.featureName, false);
      }
    });
  };

  // Filter and search
  const filteredConfigs = configs.filter(config => {
    const matchesSearch = config.featureName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterEnabled === 'all' || 
      (filterEnabled === 'enabled' && config.isEnabled) ||
      (filterEnabled === 'disabled' && !config.isEnabled);
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Memuat konfigurasi keamanan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/vapt-tools">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke VAPT Tools
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              Security Controls
            </h1>
            <p className="text-muted-foreground mt-2">
              Kelola fitur keamanan website secara terpusat
            </p>
          </div>
        </div>
        <Button onClick={loadData} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Configs</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{configs.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Protections</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {configs.filter(c => c.isEnabled).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disabled</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {configs.filter(c => !c.isEnabled).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selected</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {selectedConfigs.length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="controls" className="space-y-4">
        <TabsList>
          <TabsTrigger value="controls">Security Controls</TabsTrigger>
          <TabsTrigger value="logs">Activity Logs</TabsTrigger>
          <TabsTrigger value="backup">Backup & Restore</TabsTrigger>
        </TabsList>

        <TabsContent value="controls" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Cari fitur keamanan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <select
              value={filterEnabled}
              onChange={(e) => setFilterEnabled(e.target.value as 'all' | 'enabled' | 'disabled')}
              className="px-3 py-2 border rounded-md"
            >
              <option value="all">Semua</option>
              <option value="enabled">Aktif</option>
              <option value="disabled">Nonaktif</option>
            </select>
          </div>

          {/* Bulk Actions */}
          {selectedConfigs.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Bulk Actions</CardTitle>
                <CardDescription>
                  {selectedConfigs.length} fitur dipilih
                </CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Button onClick={enableAll} size="sm">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Enable All
                </Button>
                <Button onClick={disableAll} variant="destructive" size="sm">
                  <XCircle className="h-4 w-4 mr-2" />
                  Disable All
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Security Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredConfigs.map((config) => (
              <Card key={config.id} className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={selectedConfigs.includes(config.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedConfigs([...selectedConfigs, config.id]);
                          } else {
                            setSelectedConfigs(selectedConfigs.filter(id => id !== config.id));
                          }
                        }}
                      />
                      <div className="flex items-center gap-2">
                        {config.featureName === 'Right Click Protection' && <MousePointer className="h-5 w-5" />}
                        {config.featureName === 'F12 Protection' && <Bug className="h-5 w-5" />}
                        {config.featureName === 'Screenshot Protection' && <Eye className="h-5 w-5" />}
                        {config.featureName === 'Copy Protection' && <CopyIcon className="h-5 w-5" />}
                        {config.featureName === 'Anti Debugging' && <Bug className="h-5 w-5" />}
                        {config.featureName === 'Watermark Protection' && <FileText className="h-5 w-5" />}
                        {config.featureName === 'Anti Tampering' && <ShieldCheck className="h-5 w-5" />}
                        {config.featureName === 'Anti Scraping' && <Network className="h-5 w-5" />}
                        <span className="font-semibold">{config.featureName}</span>
                      </div>
                    </div>
                    <Badge variant={config.isEnabled ? "default" : "secondary"}>
                      {config.isEnabled ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <div className="flex items-center gap-2">
                        {config.isEnabled ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                        <span className="text-sm">
                          {config.isEnabled ? "Dilindungi" : "Tidak Dilindungi"}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Scope:</span>
                      <Badge variant="outline">{config.pageScope}</Badge>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => toggleFeature(config.featureName, !config.isEnabled)}
                        disabled={updating === config.featureName}
                        variant={config.isEnabled ? "destructive" : "default"}
                        size="sm"
                        className="flex-1"
                      >
                        {updating === config.featureName ? (
                          <RefreshCw className="h-4 w-4 animate-spin" />
                        ) : config.isEnabled ? (
                          <>
                            <XCircle className="h-4 w-4 mr-2" />
                            Disable
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Enable
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredConfigs.length === 0 && (
            <Card>
              <CardContent className="text-center py-8">
                <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Tidak ada fitur keamanan yang ditemukan</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Logs</CardTitle>
              <CardDescription>
                Riwayat aktivitas keamanan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <History className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Log aktivitas akan ditampilkan di sini</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Backup & Restore</CardTitle>
              <CardDescription>
                Kelola backup konfigurasi keamanan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Archive className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Fitur backup akan ditampilkan di sini</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
} 