import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TeamMember, Costs, BusinessMetrics } from "@/pages/Home";
import {
  TrendingUp,
  DollarSign,
  Users,
  Target,
  PieChart,
  BarChart3,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ResultsDashboardProps {
  teamMembers: TeamMember[];
  costs: Costs;
  businessMetrics: BusinessMetrics;
}

export default function ResultsDashboard({
  teamMembers,
  costs,
  businessMetrics,
}: ResultsDashboardProps) {
  // Calculate total sales compensation
  const totalSalesCompensation = teamMembers.reduce((total, member) => {
    const baseWithBenefits = member.baseSalary * (1 + member.benefitsRate / 100);
    const commissionEarned = (member.revenueGenerated * member.commissionRate) / 100;
    return total + baseWithBenefits + commissionEarned + member.bonuses + member.recruiterFee;
  }, 0);

  // Calculate total marketing costs
  const totalMarketingCosts =
    costs.advertisingSpend +
    costs.contentMarketing +
    costs.eventsTradeShows +
    costs.marketingSoftware +
    costs.agencyFees;

  // Calculate total tools costs
  const totalToolsCosts =
    costs.crmSubscription +
    costs.salesEngagementTools +
    costs.dataLeadGenTools +
    costs.communicationTools;

  // Calculate total overhead costs
  const totalOverheadCosts =
    costs.officeSpace + costs.equipment + costs.training + costs.travelEntertainment;

  // Calculate total costs
  const totalCosts =
    totalSalesCompensation + totalMarketingCosts + totalToolsCosts + totalOverheadCosts;

  // Calculate total revenue
  const totalRevenue = teamMembers.reduce(
    (total, member) => total + member.revenueGenerated,
    0
  );

  // Calculate CAC
  const cac =
    businessMetrics.newCustomersAcquired > 0
      ? totalCosts / businessMetrics.newCustomersAcquired
      : 0;

  // Calculate ROI
  const roi = totalCosts > 0 ? ((totalRevenue - totalCosts) / totalCosts) * 100 : 0;

  // Calculate LTV:CAC ratio
  const ltvCacRatio =
    cac > 0 ? businessMetrics.averageCustomerLTV / cac : 0;

  // Calculate payback period (in months)
  const monthlyRevenuePerCustomer =
    businessMetrics.averageContractValue > 0
      ? businessMetrics.averageContractValue / 12
      : 0;
  const paybackPeriod =
    monthlyRevenuePerCustomer > 0 ? cac / monthlyRevenuePerCustomer : 0;

  // Calculate cost per lead
  const costPerLead =
    businessMetrics.totalLeadsGenerated > 0
      ? totalCosts / businessMetrics.totalLeadsGenerated
      : 0;

  // Calculate individual team member metrics
  const teamMemberMetrics = teamMembers.map((member) => {
    const baseWithBenefits = member.baseSalary * (1 + member.benefitsRate / 100);
    const commissionEarned = (member.revenueGenerated * member.commissionRate) / 100;
    const totalCompensation = baseWithBenefits + commissionEarned + member.bonuses + member.recruiterFee;
    const individualROI =
      totalCompensation > 0
        ? ((member.revenueGenerated - totalCompensation) / totalCompensation) * 100
        : 0;
    const revenuePerDeal =
      member.dealsClosedCount > 0 ? member.revenueGenerated / member.dealsClosedCount : 0;

    return {
      ...member,
      totalCompensation,
      individualROI,
      revenuePerDeal,
    };
  });

  // Sort by ROI descending
  const sortedTeamMembers = [...teamMemberMetrics].sort(
    (a, b) => b.individualROI - a.individualROI
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const formatRatio = (value: number) => {
    return `${value.toFixed(2)}:1`;
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Acquisition Cost</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(cac)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Per new customer
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Return on Investment</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPercent(roi)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Overall ROI
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">LTV:CAC Ratio</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatRatio(ltvCacRatio)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {ltvCacRatio >= 3 ? "Healthy ratio" : "Below target (3:1)"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payback Period</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paybackPeriod.toFixed(1)} mo</div>
            <p className="text-xs text-muted-foreground mt-1">
              Time to recover CAC
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Breakdown</CardTitle>
          <CardDescription>Total costs by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Sales Compensation</span>
                  <span className="text-sm font-bold">{formatCurrency(totalSalesCompensation)}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{
                      width: `${totalCosts > 0 ? (totalSalesCompensation / totalCosts) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Marketing Costs</span>
                  <span className="text-sm font-bold">{formatCurrency(totalMarketingCosts)}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{
                      width: `${totalCosts > 0 ? (totalMarketingCosts / totalCosts) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Tools & Technology</span>
                  <span className="text-sm font-bold">{formatCurrency(totalToolsCosts)}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{
                      width: `${totalCosts > 0 ? (totalToolsCosts / totalCosts) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Overhead</span>
                  <span className="text-sm font-bold">{formatCurrency(totalOverheadCosts)}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-orange-600 h-2 rounded-full"
                    style={{
                      width: `${totalCosts > 0 ? (totalOverheadCosts / totalCosts) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total Costs</span>
                <span className="text-lg font-bold">{formatCurrency(totalCosts)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Cost Per Lead</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(costPerLead)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">New Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{businessMetrics.newCustomersAcquired}</div>
          </CardContent>
        </Card>
      </div>

      {/* Team Performance */}
      {teamMembers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>Individual team member metrics and ROI</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Total Compensation</TableHead>
                    <TableHead>Revenue Generated</TableHead>
                    <TableHead>Deals Closed</TableHead>
                    <TableHead>Revenue/Deal</TableHead>
                    <TableHead>Individual ROI</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedTeamMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell>{member.role}</TableCell>
                      <TableCell>{formatCurrency(member.totalCompensation)}</TableCell>
                      <TableCell>{formatCurrency(member.revenueGenerated)}</TableCell>
                      <TableCell>{member.dealsClosedCount}</TableCell>
                      <TableCell>{formatCurrency(member.revenuePerDeal)}</TableCell>
                      <TableCell>
                        <span
                          className={`font-semibold ${
                            member.individualROI >= 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {formatPercent(member.individualROI)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

