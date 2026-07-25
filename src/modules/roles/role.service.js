const BaseService = require("../../core/service/BaseService");
const roleRepository = require("./role.repository");

class RoleService extends BaseService {

    constructor() {
        super(roleRepository);
    }

    /**
     * Find Role By Name
     */
    async findByName(name) {

        return await roleRepository.findByName(name);

    }

    /**
     * Find Role By Code
     */
    async findByCode(code) {

        return await roleRepository.findByCode(code);

    }

    /**
     * Get Role With Permissions
     */
    async getRoleWithPermissions(roleId) {

        return await roleRepository.getRoleWithPermissions(roleId);

    }

    /**
     * Assign Permissions
     */
    async assignPermissions(roleId, permissions) {

        return await roleRepository.assignPermissions(
            roleId,
            permissions
        );

    }

    /**
     * Remove All Permissions
     */
    async removePermissions(roleId) {

        return await roleRepository.assignPermissions(
            roleId,
            []
        );

    }

    /**
     * Add Single Permission
     */
    async addPermission(roleId, permissionId) {

        const role = await roleRepository.findById(roleId);

        if (!role) {
            throw new Error("Role not found.");
        }

        if (
            role.permissions.includes(permissionId)
        ) {
            return role;
        }

        role.permissions.push(permissionId);

        await role.save();

        return role;

    }

    /**
     * Remove Single Permission
     */
    async removePermission(roleId, permissionId) {

        const role = await roleRepository.findById(roleId);

        if (!role) {
            throw new Error("Role not found.");
        }

        role.permissions = role.permissions.filter(

            id => id.toString() !== permissionId

        );

        await role.save();

        return role;

    }

}

module.exports = new RoleService();