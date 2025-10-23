import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BusinessMetrics } from "@/pages/Home";

interface BusinessMetricsSectionProps {
  businessMetrics: BusinessMetrics;
  setBusinessMetrics: (metrics: BusinessMetrics) => void;
}

export default function BusinessMetricsSection({
  businessMetrics,
  setBusinessMetrics,
}: BusinessMetricsSectionProps) {
  const updateMetric = (field: keyof BusinessMetrics, value: any) => {
    setBusinessMetrics({ ...businessMetrics, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Time Period */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Calculation Period</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="periodType">Period Type</Label>
            <Select
              value={businessMetrics.periodType}
              onValueChange={(value) => updateMetric("periodType", value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Customer Metrics */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Customer Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="newCustomersAcquired">New Customers Acquired</Label>
            <Input
              id="newCustomersAcquired"
              type="number"
              value={businessMetrics.newCustomersAcquired}
              onChange={(e) =>
                updateMetric("newCustomersAcquired", parseInt(e.target.value) || 0)
              }
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="averageCustomerLTV">Average Customer LTV</Label>
            <Input
              id="averageCustomerLTV"
              type="number"
              value={businessMetrics.averageCustomerLTV}
              onChange={(e) =>
                updateMetric("averageCustomerLTV", parseFloat(e.target.value) || 0)
              }
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="averageContractValue">Average Contract Value</Label>
            <Input
              id="averageContractValue"
              type="number"
              value={businessMetrics.averageContractValue}
              onChange={(e) =>
                updateMetric("averageContractValue", parseFloat(e.target.value) || 0)
              }
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerRetentionRate">Customer Retention Rate (%)</Label>
            <Input
              id="customerRetentionRate"
              type="number"
              value={businessMetrics.customerRetentionRate}
              onChange={(e) =>
                updateMetric("customerRetentionRate", parseFloat(e.target.value) || 0)
              }
              placeholder="0"
            />
          </div>
        </div>
      </div>

      {/* Pipeline & Lead Metrics */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Pipeline & Lead Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="totalLeadsGenerated">Total Leads Generated</Label>
            <Input
              id="totalLeadsGenerated"
              type="number"
              value={businessMetrics.totalLeadsGenerated}
              onChange={(e) =>
                updateMetric("totalLeadsGenerated", parseInt(e.target.value) || 0)
              }
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mqls">Marketing Qualified Leads (MQLs)</Label>
            <Input
              id="mqls"
              type="number"
              value={businessMetrics.mqls}
              onChange={(e) => updateMetric("mqls", parseInt(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sqls">Sales Qualified Leads (SQLs)</Label>
            <Input
              id="sqls"
              type="number"
              value={businessMetrics.sqls}
              onChange={(e) => updateMetric("sqls", parseInt(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="averageSalesCycleDays">Average Sales Cycle (Days)</Label>
            <Input
              id="averageSalesCycleDays"
              type="number"
              value={businessMetrics.averageSalesCycleDays}
              onChange={(e) =>
                updateMetric("averageSalesCycleDays", parseInt(e.target.value) || 0)
              }
              placeholder="0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

