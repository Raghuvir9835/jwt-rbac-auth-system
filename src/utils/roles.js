/**
 * Roles and Permissions Definitions for Role-Based Access Control (RBAC)
 */

export const ROLES = {
  ADMIN: 'Admin',
  EDITOR: 'Editor',
  VIEWER: 'Viewer'
};

// Route access permissions matrix according to project RBAC rules
export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: ['/dashboard', '/admin', '/editor', '/viewer', '/profile'],
  [ROLES.EDITOR]: ['/dashboard', '/editor', '/profile'],
  [ROLES.VIEWER]: ['/dashboard', '/viewer', '/profile']
};

/**
 * Helper to check if a role is authorized to access a given path
 * @param {string} userRole 
 * @param {string} allowedRoles - Single role string or array of allowed roles
 * @returns {boolean}
 */
export const hasPermission = (userRole, allowedRoles) => {
  if (!userRole) return false;
  if (!allowedRoles || allowedRoles.length === 0) return true;

  if (Array.isArray(allowedRoles)) {
    return allowedRoles.includes(userRole);
  }

  return allowedRoles === userRole;
};
