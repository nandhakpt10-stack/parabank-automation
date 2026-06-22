/**
 * Generates dynamic, unique test user data for registration.
 * Using a simple custom generator to avoid heavy faker dependency at runtime.
 */

const { v4: uuidv4 } = (() => {
  try {
    return require("uuid");
  } catch {
    return {
      v4: () => Math.random().toString(36).substring(2, 10) + Date.now().toString(36),
    };
  }
})();

class TestDataGenerator {
  /**
   * Generates a unique user object for ParaBank registration.
   * @returns {Object} user registration data
   */
  static generateUser() {
    const uid = Date.now().toString(36).toUpperCase();
    const firstNames = ["James", "Emily", "Lucas", "Olivia", "Noah", "Sophia", "Ethan", "Ava"];
    const lastNames = ["Walker", "Brooks", "Turner", "Hayes", "Mitchell", "Collins", "Reed", "Morgan"];

    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

    return {
      firstName,
      lastName,
      address: "123 Automation Lane",
      city: "Test City",
      state: "CA",
      zipCode: "90001",
      phone: `555-${Math.floor(1000 + Math.random() * 9000)}`,
      ssn: `${Math.floor(100 + Math.random() * 900)}-${Math.floor(10 + Math.random() * 90)}-${Math.floor(1000 + Math.random() * 9000)}`,
      username: `user_${firstName.toLowerCase()}_${uid}`,
      password: `P@ssw0rd_${uid}`,
    };
  }

  /**
   * Saves generated user data to a shared context object.
   * @param {Object} world - Cucumber World context
   */
  static attachUserToWorld(world) {
    world.testUser = this.generateUser();
    return world.testUser;
  }
}

module.exports = TestDataGenerator;
