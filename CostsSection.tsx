import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Costs } from "@/pages/Home";

interface CostsSectionProps {
  costs: Costs;
  setCosts: (costs: Costs) => void;
}

export default function CostsSection({ costs, setCosts }: CostsSectionProps) {
  const updateCost = (field: keyof Costs, value: number) => {
    setCosts({ ...costs, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Marketing Expenses */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Marketing Expenses</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="advertisingSpend">Advertising Spend</Label>
            <Input
              id="advertisingSpend"
              type="number"
              value={costs.advertisingSpend}
              onChange={(e) => updateCost("advertisingSpend", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contentMarketing">Content Marketing</Label>
            <Input
              id="contentMarketing"
              type="number"
              value={costs.contentMarketing}
              onChange={(e) => updateCost("contentMarketing", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="eventsTradeShows">Events & Trade Shows</Label>
            <Input
              id="eventsTradeShows"
              type="number"
              value={costs.eventsTradeShows}
              onChange={(e) => updateCost("eventsTradeShows", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="marketingSoftware">Marketing Software/Tools</Label>
            <Input
              id="marketingSoftware"
              type="number"
              value={costs.marketingSoftware}
              onChange={(e) => updateCost("marketingSoftware", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="agencyFees">Agency/Consultant Fees</Label>
            <Input
              id="agencyFees"
              type="number"
              value={costs.agencyFees}
              onChange={(e) => updateCost("agencyFees", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
        </div>
      </div>

      {/* Sales Tools & Technology */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Sales Tools & Technology</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="crmSubscription">CRM Subscription</Label>
            <Input
              id="crmSubscription"
              type="number"
              value={costs.crmSubscription}
              onChange={(e) => updateCost("crmSubscription", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="salesEngagementTools">Sales Engagement Tools</Label>
            <Input
              id="salesEngagementTools"
              type="number"
              value={costs.salesEngagementTools}
              onChange={(e) => updateCost("salesEngagementTools", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dataLeadGenTools">Data & Lead Generation Tools</Label>
            <Input
              id="dataLeadGenTools"
              type="number"
              value={costs.dataLeadGenTools}
              onChange={(e) => updateCost("dataLeadGenTools", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="communicationTools">Communication Tools</Label>
            <Input
              id="communicationTools"
              type="number"
              value={costs.communicationTools}
              onChange={(e) => updateCost("communicationTools", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
        </div>
      </div>

      {/* Overhead Costs */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Overhead Costs</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="officeSpace">Office Space Allocation</Label>
            <Input
              id="officeSpace"
              type="number"
              value={costs.officeSpace}
              onChange={(e) => updateCost("officeSpace", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="equipment">Equipment & Hardware</Label>
            <Input
              id="equipment"
              type="number"
              value={costs.equipment}
              onChange={(e) => updateCost("equipment", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="training">Training & Development</Label>
            <Input
              id="training"
              type="number"
              value={costs.training}
              onChange={(e) => updateCost("training", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="travelEntertainment">Travel & Entertainment</Label>
            <Input
              id="travelEntertainment"
              type="number"
              value={costs.travelEntertainment}
              onChange={(e) => updateCost("travelEntertainment", parseFloat(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

