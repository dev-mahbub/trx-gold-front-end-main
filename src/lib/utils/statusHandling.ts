// Helper functions for status handling
export function getStatusClass(status: string) {
    switch (status) {
      case "active":
        return "success"; // Green for active
      case "approved":
        return "success"; // Green for active
      case "deactivate":
        return "white";  // Red for deactivate
      case "pending":
        return "warning"; // Yellow for pending
      case "rejected":
        return "danger";   // Dark red or error class for rejected
      default:
        return "white-opacity"; // Default class
    }
  }
  
  export function getStatusLabel(status: string) {
    switch (status) {
      case "active":
        return "Active";
      case "approved":
        return "Approved";
      case "deactivate":
        return "Deactivated";
      case "pending":
        return "Pending";
      case "rejected":
        return "Rejected";
      default:
        return "Unknown Status";
    }
  }