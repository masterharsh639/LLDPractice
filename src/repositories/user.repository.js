class UserRepository {
    constructor(User) {
        this.User = User;
    }


    async createUser(data) {
        return this.User.create(data); // ✅ Sequelize returns the created row
    }


    async findByEmail(email) {
        console.log("findbyemailId", email);

        return this.User.findOne({ where: { email } });
    }
}

module.exports = UserRepository;