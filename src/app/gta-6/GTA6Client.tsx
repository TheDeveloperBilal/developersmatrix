'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Gamepad2, 
  Cpu, 
  HardDrive, 
  Monitor, 
  Calendar, 
  MapPin,
  DollarSign,
  Star,
  Users,
  Clock,
  ExternalLink,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Zap,
  Newspaper,
  Building,
  Image as ImageIcon
} from 'lucide-react';
import { matchHardware, type HardwareItem, type HardwareKind } from '@/lib/hardware/catalogue';

type PartStatus = 'pass' | 'fail' | 'recommended' | 'unknown';

interface GTANews {
  title: string;
  source: string;
  date: string;
  url: string;
  snippet: string;
}

interface SystemRequirements {
  minimum: {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
    storage: string;
  };
  recommended: {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
    storage: string;
  };
}

export default function GTA6Client({ launchBlock }: { launchBlock?: ReactNode } = {}) {
  const [userSpecs, setUserSpecs] = useState({ cpu: '', gpu: '', ram: 16, storage: 500 });
  const [compatibilityResult, setCompatibilityResult] = useState<null | {
    canRun: boolean;
    unknown: boolean;
    cpu: PartStatus;
    gpu: PartStatus;
    ram: PartStatus;
    storage: PartStatus;
    overallScore: number;
  }>(null);
  const [news, setNews] = useState<GTANews[]>([]);
  const [loadingNews, setLoadingNews] = useState(false);
  const [activeTab, setActiveTab] = useState('requirements');

  // Rockstar has published NO PC requirements for GTA 6 and has not announced a PC
  // version. These figures are Rockstar's own published specs for Grand Theft Auto V
  // Enhanced (2025), used as a preparation baseline and labelled as such everywhere
  // they appear. Do not relabel them as GTA 6 requirements.
  // Source: https://support.rockstargames.com/articles/lMQXeP2Z1mN3g9oZiBZFR/grand-theft-auto-v-pc-system-requirements
  const requirements: SystemRequirements = {
    minimum: {
      os: 'Windows 10 (build 1909 or above)',
      processor: 'Intel Core i7-4770 / AMD FX-9590',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1630 4GB / AMD Radeon RX 6400',
      storage: '105 GB, SSD required'
    },
    recommended: {
      os: 'Windows 11',
      processor: 'Intel Core i5-9600K / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 8GB / AMD Radeon RX 6600 XT',
      storage: '105 GB, DirectStorage compatible drive'
    }
  };

  const gameInfo = {
    title: "Grand Theft Auto VI",
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    releaseDate: "November 19, 2026",
    consoleRelease: "November 19, 2026",
    pcRelease: "Not announced",
    price: "$79.99 Standard, $99.99 Ultimate",
    platforms: ["PlayStation 5", "Xbox Series X|S"],
    pcPlatforms: ["PC: no version announced, no store listing"],
    genres: ["Action", "Adventure", "Open World"],
    rating: "Metacritic 99 at launch",
    location: "Vice City, Leonida",
    protagonists: ["Lucia Caminos", "Jason Duval"],
    preOrderDate: "June 25, 2026",
    features: [
      "Set in Leonida, Rockstar's version of Florida, with Vice City as its main city",
      "Two leads: Lucia Caminos and Jason Duval",
      "Regions shown so far: the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park",
      "Out now on PlayStation 5 and Xbox Series X|S since November 19, 2026",
      "Single player only for now; Rockstar has not announced an online mode",
      "30 fps on every console, with no 60 fps mode (Digital Foundry)",
      "Game of the Year at The Game Awards on December 10, 2026"
    ]
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoadingNews(true);
    try {
      const response = await fetch('/api/gta6-news');
      if (response.ok) {
        const data = await response.json();
        setNews(data.news || []);
      }
    } catch (error) {
      console.error('Failed to fetch news:', error);
    } finally {
      setLoadingNews(false);
    }
  };

  const checkCompatibility = () => {
    const cpu = matchHardware(userSpecs.cpu, 'cpu');
    const gpu = matchHardware(userSpecs.gpu, 'gpu');

    // GTA V Enhanced, because the result text names that game. Its lowest listed parts are the
    // FX-9590 and GTX 1630 at minimum, and the Ryzen 5 3600 and RX 6600 XT recommended.
    const grade = (part: HardwareItem | null, kind: HardwareKind, min: string, rec: string): PartStatus => {
      if (!part) return 'unknown';
      if (part.score >= (matchHardware(rec, kind)?.score ?? Infinity)) return 'recommended';
      return part.score >= (matchHardware(min, kind)?.score ?? Infinity) ? 'pass' : 'fail';
    };
    const cpuResult = grade(cpu, 'cpu', 'AMD FX-9590', 'AMD Ryzen 5 3600');
    const gpuResult = grade(gpu, 'gpu', 'NVIDIA GeForce GTX 1630', 'AMD Radeon RX 6600 XT');
    const ramResult: PartStatus = userSpecs.ram >= 16 ? 'recommended' : userSpecs.ram >= 8 ? 'pass' : 'fail';
    const storageResult: PartStatus = userSpecs.storage >= 105 ? 'recommended' : 'fail';

    const parts = [cpuResult, gpuResult, ramResult];
    const unknown = parts.includes('unknown');
    const canRun = !unknown && !parts.includes('fail');
    const overallScore = Math.round(
      [...parts, storageResult].reduce((sum, r) => sum + (r === 'recommended' ? 100 : r === 'pass' ? 70 : 0), 0) / 4
    );

    setCompatibilityResult({ canRun, unknown, cpu: cpuResult, gpu: gpuResult, ram: ramResult, storage: storageResult, overallScore });
  };

  const getStatusIcon = (status: PartStatus) => {
    switch (status) {
      case 'recommended': return <Zap className="w-5 h-5 text-green-500" />;
      case 'pass': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'fail': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'unknown': return <AlertTriangle className="w-5 h-5 text-amber-600" />;
    }
  };

  const getStatusBadge = (status: PartStatus) => {
    switch (status) {
      case 'recommended': return <Badge className="bg-green-500">Optimal</Badge>;
      case 'pass': return <Badge className="bg-yellow-500">Playable</Badge>;
      case 'fail': return <Badge className="bg-red-500">Below Minimum</Badge>;
      case 'unknown': return <Badge className="bg-amber-600">Not Recognised</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900/20 via-background to-background">
      {/* Hero Section */}
      <section className="relative py-8 sm:py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20" />
        
        {/* Game Cover Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="/images/games/gta6.png" 
            alt="GTA 6 Cover"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div className="text-center md:text-left min-w-0">
              <div className="inline-flex items-center gap-2 bg-purple-500/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 max-w-full">
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 shrink-0" />
                <span className="text-purple-300 text-xs sm:text-sm font-medium whitespace-nowrap">Out now · PS5 and Xbox Series X|S</span>
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 break-words">
                Grand Theft Auto <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">VI</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl mb-4 sm:mb-8">
                Out now on consoles, with no PC version yet. The latest patch, online status, performance and confirmed news, plus what PC players can check while they wait.
              </p>
              {/* Flex wrap, not a two column grid. The Badge component is w-fit and
                  whitespace-nowrap, so a long badge ignores a fixed grid track and runs
                  underneath the badge in the next column. Wrapping lets long badges take
                  their own line instead. max-w-full and min-w-0 let the text truncate
                  rather than push past the viewport. */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-4">
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-green-400 shrink-0" />
                  <span className="truncate">On sale now</span>
                </Badge>
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-yellow-400 shrink-0" />
                  <span className="truncate">Metacritic 99</span>
                </Badge>
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-purple-400 shrink-0" />
                  <span className="truncate">Console: {gameInfo.consoleRelease}</span>
                </Badge>
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-orange-400 shrink-0" />
                  <span className="truncate">PC: not announced</span>
                </Badge>
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-green-400 shrink-0" />
                  <span className="truncate sm:hidden">$79.99 to $99.99</span>
                  <span className="truncate hidden sm:inline">{gameInfo.price}</span>
                </Badge>
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <Building className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-blue-400 shrink-0" />
                  <span className="truncate">{gameInfo.developer}</span>
                </Badge>
                <Badge variant="outline" className="max-w-full min-w-0 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm justify-center">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-yellow-400 shrink-0" />
                  <span className="truncate">{gameInfo.location}</span>
                </Badge>
              </div>
            </div>
            
            {/* Game Cover */}
            <div className="mt-6 md:mt-0">
              <div className="relative max-w-[240px] sm:max-w-sm md:max-w-md mx-auto">
                <img 
                  src="/images/games/gta6.png" 
                  alt="GTA 6 Cover Art"
                  className="w-full rounded-2xl shadow-2xl shadow-purple-500/20 border border-purple-500/30"
                />
                <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm">
                  Out now
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {launchBlock}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-16">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 sm:mb-8 bg-muted/50 p-1 flex flex-wrap h-auto gap-1">
            <TabsTrigger value="requirements" className="px-3 sm:px-6 py-2 text-xs sm:text-sm">
              <Monitor className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">System </span>Requirements
            </TabsTrigger>
            <TabsTrigger value="checker" className="px-3 sm:px-6 py-2 text-xs sm:text-sm">
              <Cpu className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Can I Run It?
            </TabsTrigger>
            <TabsTrigger value="features" className="px-3 sm:px-6 py-2 text-xs sm:text-sm">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Features
            </TabsTrigger>
            <TabsTrigger value="news" className="px-3 sm:px-6 py-2 text-xs sm:text-sm">
              <Newspaper className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              News
            </TabsTrigger>
          </TabsList>

          {/* System Requirements Tab */}
          <TabsContent value="requirements">
            <div className="mb-5 rounded-xl border border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-5">
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                Rockstar has not published PC requirements for GTA 6
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                No PC version has been announced, so no specs exist. The figures below are
                Rockstar&rsquo;s published requirements for Grand Theft Auto V Enhanced, its most
                recent PC release, shown here as a preparation baseline. They are not GTA 6
                requirements and nobody has those yet.{' '}
                <a
                  href="/tools/can-you-run-it/gta-6"
                  className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Full explanation here
                </a>
                .
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Card className="border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                    Baseline minimum (GTA V Enhanced)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Flex column at mobile, two column grid from sm up. A grid here
                      broke on phones: the storage row carried col-span-2, which forces a
                      two track grid even when the single column rule does not apply, and
                      the first track collapsed to zero width so every label sat on top of
                      the one beside it. */}
                  <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">OS</p>
                      <p className="font-medium">{requirements.minimum.os}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Processor</p>
                      <p className="font-medium">{requirements.minimum.processor}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Memory</p>
                      <p className="font-medium">{requirements.minimum.memory}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Graphics</p>
                      <p className="font-medium">{requirements.minimum.graphics}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-muted-foreground">Storage</p>
                      <p className="font-medium">{requirements.minimum.storage}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                    Baseline recommended (GTA V Enhanced)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Flex column at mobile, two column grid from sm up. A grid here
                      broke on phones: the storage row carried col-span-2, which forces a
                      two track grid even when the single column rule does not apply, and
                      the first track collapsed to zero width so every label sat on top of
                      the one beside it. */}
                  <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">OS</p>
                      <p className="font-medium">{requirements.recommended.os}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Processor</p>
                      <p className="font-medium">{requirements.recommended.processor}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Memory</p>
                      <p className="font-medium">{requirements.recommended.memory}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Graphics</p>
                      <p className="font-medium">{requirements.recommended.graphics}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-muted-foreground">Storage</p>
                      <p className="font-medium">{requirements.recommended.storage}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6 bg-muted/30">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Platform Availability
                </h3>
                <div className="flex flex-wrap gap-3">
                  {gameInfo.platforms.map(platform => (
                    <Badge key={platform} variant="secondary" className="px-4 py-2">
                      {platform}
                    </Badge>
                  ))}
                  {gameInfo.pcPlatforms.map(platform => (
                    <Badge key={platform} variant="outline" className="px-4 py-2 border-orange-300 text-orange-600">
                      {platform}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                  <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">
                    No PC version announced
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Rockstar lists PS5 and Xbox Series X|S only. It brought GTA V to PC about nineteen months after consoles and Red Dead Redemption 2 just over twelve months after. The same gaps would put a GTA 6 PC release between late November 2027 and June 2028, which is arithmetic on past releases. A GamesBeat report from October 2026 said early 2027, citing anonymous sources. Rockstar has confirmed neither.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Can I Run It Tab */}
          <TabsContent value="checker">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
                  Can Your PC Run GTA 6?
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium flex items-center gap-2">
                          <Cpu className="w-4 h-4" /> CPU (Processor)
                        </label>
                        <input
                          type="text"
                          className="w-full h-10 sm:h-11 px-3 rounded-md border border-input bg-background text-sm min-h-[44px]"
                          placeholder="e.g., Intel Core i5-12400"
                          value={userSpecs.cpu}
                          onChange={(e) => {
                            setUserSpecs({ ...userSpecs, cpu: e.target.value });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium flex items-center gap-2">
                          <Monitor className="w-4 h-4" /> GPU (Graphics Card)
                        </label>
                        <input
                          type="text"
                          className="w-full h-10 sm:h-11 px-3 rounded-md border border-input bg-background text-sm min-h-[44px]"
                          placeholder="e.g., NVIDIA RTX 3060"
                          value={userSpecs.gpu}
                          onChange={(e) => {
                            setUserSpecs({ ...userSpecs, gpu: e.target.value });
                          }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="space-y-2">
                          <label className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
                            <HardDrive className="w-3 h-3 sm:w-4 sm:h-4" /> RAM (GB)
                          </label>
                          <input
                            type="number"
                            className="w-full h-10 sm:h-11 px-3 rounded-md border border-input bg-background text-sm min-h-[44px]"
                            placeholder="16"
                            value={userSpecs.ram}
                            onChange={(e) => setUserSpecs({ ...userSpecs, ram: parseInt(e.target.value) || 0 })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs sm:text-sm font-medium">Storage (GB)</label>
                          <input
                            type="number"
                            className="w-full h-10 sm:h-11 px-3 rounded-md border border-input bg-background text-sm min-h-[44px]"
                            placeholder="500"
                            value={userSpecs.storage}
                            onChange={(e) => setUserSpecs({ ...userSpecs, storage: parseInt(e.target.value) || 0 })}
                          />
                        </div>
                      </div>
                    </div>
                    <Button 
                      onClick={checkCompatibility}
                      disabled={!userSpecs.cpu || !userSpecs.gpu}
                      className="w-full h-11 sm:h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 min-h-[44px]"
                    >
                      Check Compatibility
                    </Button>
                  </div>

                  {compatibilityResult ? (
                    <div className={`p-6 rounded-xl border ${compatibilityResult.canRun ? 'border-green-500/50 bg-green-500/5' : compatibilityResult.unknown ? 'border-amber-500/50 bg-amber-500/5' : 'border-red-500/50 bg-red-500/5'}`}>
                      <div className="text-center mb-6">
                        {compatibilityResult.canRun ? (
                          <>
                            <CheckCircle className="w-16 h-16 mx-auto text-green-500 mb-3" />
                            <h3 className="text-xl font-bold text-green-500">Your PC clears Rockstar's current PC baseline</h3>
                            <p className="text-muted-foreground">
                              {compatibilityResult.cpu === 'recommended' && compatibilityResult.gpu === 'recommended' && compatibilityResult.ram === 'recommended' ? 'It meets the GTA V Enhanced recommended specs' : 'It meets the GTA V Enhanced minimum specs'}
                            </p>
                          </>
                        ) : compatibilityResult.unknown ? (
                          <>
                            <AlertTriangle className="w-16 h-16 mx-auto text-amber-600 mb-3" />
                            <h3 className="text-xl font-bold text-amber-700 dark:text-amber-400">We do not recognise that part</h3>
                            <p className="text-muted-foreground">Type the full model name, such as Ryzen 5 3600 or RTX 3060, and check again.</p>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-16 h-16 mx-auto text-red-500 mb-3" />
                            <h3 className="text-xl font-bold text-red-500">Below Rockstar's current PC baseline</h3>
                            <p className="text-muted-foreground">It falls short of the GTA V Enhanced minimum, so a future GTA 6 PC version would likely need an upgrade</p>
                          </>
                        )}
                      </div>

                      <div className="space-y-3">
                        {[
                          { label: 'CPU', status: compatibilityResult.cpu },
                          { label: 'GPU', status: compatibilityResult.gpu },
                          { label: 'RAM', status: compatibilityResult.ram },
                          { label: 'Storage', status: compatibilityResult.storage },
                        ].map(item => (
                          <div key={item.label} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              {getStatusIcon(item.status)}
                              <span className="font-medium">{item.label}</span>
                            </div>
                            {getStatusBadge(item.status)}
                          </div>
                        ))}
                      </div>

                      {!compatibilityResult.unknown && <div className="mt-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Overall Compatibility</span>
                          <span>{compatibilityResult.overallScore}%</span>
                        </div>
                        <Progress value={compatibilityResult.overallScore} className="h-3" />
                      </div>}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-64 bg-muted/30 rounded-xl">
                      <div className="text-center text-muted-foreground">
                        <Gamepad2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p>Enter your PC specs to check compatibility</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Features Tab */}
          <TabsContent value="features">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                    Key Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {gameInfo.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
                    Game Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="font-semibold">{gameInfo.location}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Protagonists</p>
                      <p className="font-semibold">{gameInfo.protagonists.join(' & ')}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Developer</p>
                      <p className="font-semibold">{gameInfo.developer}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Release</p>
                      <p className="font-semibold">{gameInfo.releaseDate}</p>
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold mb-2">Two leads</h4>
                    <p className="text-sm text-muted-foreground">
                      Lucia Caminos and Jason Duval lead the story, a couple pulled into crime in Leonida.
                      We have not played it ourselves, so we leave how the two play together to the reviews.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* News Tab */}
          <TabsContent value="news">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Newspaper className="w-4 h-4 sm:w-5 sm:h-5" />
                    Latest GTA 6 News
                  </CardTitle>
                  <span className="text-xs text-muted-foreground">Checked against official announcements</span>
                </div>
              </CardHeader>
              <CardContent>
                {loadingNews ? (
                  <div className="flex items-center justify-center py-12">
                    <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground" />
                  </div>
                ) : news.length > 0 ? (
                  <div className="space-y-4">
                    {news.map((item, i) => (
                      <a
                        key={i}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors group"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-medium group-hover:text-purple-500 transition-colors">{item.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{item.snippet}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                              <span>{item.source}</span>
                              <span>{item.date}</span>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-purple-500 shrink-0" />
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Newspaper className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No news to show right now.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
