import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TeamMember } from "@/pages/Home";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import { toast } from "sonner";

interface TeamMembersSectionProps {
  teamMembers: TeamMember[];
  setTeamMembers: (members: TeamMember[]) => void;
}

export default function TeamMembersSection({
  teamMembers,
  setTeamMembers,
}: TeamMembersSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [formData, setFormData] = useState<Partial<TeamMember>>({
    name: "",
    role: "",
    employmentType: "Full-time",
    baseSalary: 0,
    commissionRate: 0,
    commissionType: "percentage",
    bonuses: 0,
    benefitsRate: 25,
    recruiterFee: 0,
    dealsClosedCount: 0,
    revenueGenerated: 0,
    leadsWorked: 0,
    conversionRate: 0,
  });

  const handleAddOrUpdate = () => {
    if (!formData.name || !formData.role) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingMember) {
      setTeamMembers(
        teamMembers.map((member) =>
          member.id === editingMember.id
            ? { ...formData, id: editingMember.id } as TeamMember
            : member
        )
      );
      toast.success("Team member updated successfully");
    } else {
      const newMember: TeamMember = {
        ...formData,
        id: Date.now().toString(),
      } as TeamMember;
      setTeamMembers([...teamMembers, newMember]);
      toast.success("Team member added successfully");
    }

    resetForm();
  };

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member);
    setFormData(member);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setTeamMembers(teamMembers.filter((member) => member.id !== id));
    toast.success("Team member removed");
  };

  const resetForm = () => {
    setFormData({
      name: "",
      role: "",
      employmentType: "Full-time",
      baseSalary: 0,
      commissionRate: 0,
      commissionType: "percentage",
      bonuses: 0,
      benefitsRate: 25,
      recruiterFee: 0,
      dealsClosedCount: 0,
      revenueGenerated: 0,
      leadsWorked: 0,
      conversionRate: 0,
    });
    setEditingMember(null);
    setIsDialogOpen(false);
  };

  const updateFormField = (field: keyof TeamMember, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-600">
          {teamMembers.length} team member{teamMembers.length !== 1 ? "s" : ""}
        </p>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetForm()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Team Member
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingMember ? "Edit Team Member" : "Add Team Member"}
              </DialogTitle>
              <DialogDescription>
                Enter the team member's information, compensation details, and performance metrics
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => updateFormField("name", e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role/Title *</Label>
                    <Input
                      id="role"
                      value={formData.role}
                      onChange={(e) => updateFormField("role", e.target.value)}
                      placeholder="Account Executive"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employmentType">Employment Type</Label>
                    <Select
                      value={formData.employmentType}
                      onValueChange={(value) => updateFormField("employmentType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Compensation */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">Compensation Structure</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="baseSalary">Base Salary (Annual)</Label>
                    <Input
                      id="baseSalary"
                      type="number"
                      value={formData.baseSalary}
                      onChange={(e) => updateFormField("baseSalary", parseFloat(e.target.value) || 0)}
                      placeholder="80000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                    <Input
                      id="commissionRate"
                      type="number"
                      value={formData.commissionRate}
                      onChange={(e) => updateFormField("commissionRate", parseFloat(e.target.value) || 0)}
                      placeholder="10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bonuses">Bonuses (Annual)</Label>
                    <Input
                      id="bonuses"
                      type="number"
                      value={formData.bonuses}
                      onChange={(e) => updateFormField("bonuses", parseFloat(e.target.value) || 0)}
                      placeholder="5000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="benefitsRate">Benefits & Taxes (%)</Label>
                    <Input
                      id="benefitsRate"
                      type="number"
                      value={formData.benefitsRate}
                      onChange={(e) => updateFormField("benefitsRate", parseFloat(e.target.value) || 0)}
                      placeholder="25"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="recruiterFee">One-Time Recruiter Fee</Label>
                    <Input
                      id="recruiterFee"
                      type="number"
                      value={formData.recruiterFee}
                      onChange={(e) => updateFormField("recruiterFee", parseFloat(e.target.value) || 0)}
                      placeholder="15000"
                    />
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dealsClosedCount">Deals Closed</Label>
                    <Input
                      id="dealsClosedCount"
                      type="number"
                      value={formData.dealsClosedCount}
                      onChange={(e) => updateFormField("dealsClosedCount", parseInt(e.target.value) || 0)}
                      placeholder="12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="revenueGenerated">Revenue Generated</Label>
                    <Input
                      id="revenueGenerated"
                      type="number"
                      value={formData.revenueGenerated}
                      onChange={(e) => updateFormField("revenueGenerated", parseFloat(e.target.value) || 0)}
                      placeholder="250000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="leadsWorked">Leads Worked</Label>
                    <Input
                      id="leadsWorked"
                      type="number"
                      value={formData.leadsWorked}
                      onChange={(e) => updateFormField("leadsWorked", parseInt(e.target.value) || 0)}
                      placeholder="100"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="conversionRate">Conversion Rate (%)</Label>
                    <Input
                      id="conversionRate"
                      type="number"
                      value={formData.conversionRate}
                      onChange={(e) => updateFormField("conversionRate", parseFloat(e.target.value) || 0)}
                      placeholder="12"
                    />
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
              <Button onClick={handleAddOrUpdate}>
                {editingMember ? "Update" : "Add"} Member
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {teamMembers.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-lg">
          <Users className="h-12 w-12 mx-auto text-slate-400 mb-3" />
          <p className="text-slate-600 mb-4">No team members added yet</p>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Team Member
          </Button>
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Base Salary</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Recruiter Fee</TableHead>
                <TableHead>Deals Closed</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell>${member.baseSalary.toLocaleString()}</TableCell>
                  <TableCell>{member.commissionRate}%</TableCell>
                  <TableCell>${member.recruiterFee.toLocaleString()}</TableCell>
                  <TableCell>{member.dealsClosedCount}</TableCell>
                  <TableCell>${member.revenueGenerated.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(member)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(member.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

