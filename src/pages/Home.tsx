import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TeamMembersSection from "@/components/TeamMembersSection";
import CostsSection from "@/components/CostsSection";
import BusinessMetricsSection from "@/components/BusinessMetricsSection";
import ResultsDashboard from "@/components/ResultsDashboard";
import { Calculator, Users, DollarSign, TrendingUp } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  employmentType: string;
  baseSalary: number;
  commissionRate: number;
  commissionType: string;
  bonuses: number;
  benefitsRate: number;
  recruiterFee: number;
  dealsClosedCount: number;
  revenueGenerated: number;
  leadsWorked: number;
  conversionRate: number;
}

export interface Costs {
  advertisingSpend: number;
  contentMarketing: number;
  eventsTradeShows: number;
  marketingSoftware: number;
  agencyFees: number;
  crmSubscription: number;
  salesEngagementTools: number;
  dataLeadGenTools: number;
  communicationTools: number;
  officeSpace: number;
  equipment: number;
  training: number;
  travelEntertainment: number;
}

export interface BusinessMetrics {
  newCustomersAcquired: number;
  averageCustomerLTV: number;
  averageContractValue: number;
  customerRetentionRate: number;
  totalLeadsGenerated: number;
  mqls: number;
  sqls: number;
  averageSalesCycleDays: number;
  periodType: string;
}

export default function Home() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [costs, setCosts] = useState<Costs>({
    advertisingSpend: 0,
    contentMarketing: 0,
    eventsTradeShows: 0,
    marketingSoftware: 0,
    agencyFees: 0,
    crmSubscription: 0,
    salesEngagementTools: 0,
    dataLeadGenTools: 0,
    communicationTools: 0,
    officeSpace: 0,
    equipment: 0,
    training: 0,
    travelEntertainment: 0,
  });
  const [businessMetrics, setBusinessMetrics] = useState<BusinessMetrics>({
    newCustomersAcquired: 0,
    averageCustomerLTV: 0,
    averageContractValue: 0,
    customerRetentionRate: 0,
    totalLeadsGenerated: 0,
    mqls: 0,
    sqls: 0,
    averageSalesCycleDays: 0,
    periodType: "monthly",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Calculator className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-900">CAC & ROI Calculator</h1>
          </div>
          <p className="text-slate-600 text-lg">
            Track your sales team performance and calculate customer acquisition costs with precision
          </p>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[600px] lg:mx-auto">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Team
            </TabsTrigger>
            <TabsTrigger value="costs" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Costs
            </TabsTrigger>
            <TabsTrigger value="metrics" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Metrics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <ResultsDashboard
              teamMembers={teamMembers}
              costs={costs}
              businessMetrics={businessMetrics}
            />
          </TabsContent>

          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Sales Team Members</CardTitle>
                <CardDescription>
                  Add and manage your sales team members with their compensation and performance data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TeamMembersSection
                  teamMembers={teamMembers}
                  setTeamMembers={setTeamMembers}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="costs">
            <Card>
              <CardHeader>
                <CardTitle>Marketing & Operational Costs</CardTitle>
                <CardDescription>
                  Enter all marketing, tools, and overhead costs for the calculation period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CostsSection costs={costs} setCosts={setCosts} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics">
            <Card>
              <CardHeader>
                <CardTitle>Business Performance Metrics</CardTitle>
                <CardDescription>
                  Input customer data and pipeline metrics for CAC and ROI calculations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BusinessMetricsSection
                  businessMetrics={businessMetrics}
                  setBusinessMetrics={setBusinessMetrics}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}


