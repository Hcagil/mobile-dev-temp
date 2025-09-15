# ESD CRM Mobile Application

A modern CRM mobile application built with React Native and Expo, featuring full production pipeline, automated testing, and agile development practices.

![CI/CD Status](https://github.com/Hcagil/esd-crm/workflows/CI/CD%20Pipeline/badge.svg)
[![Coverage](https://codecov.io/gh/Hcagil/esd-crm/branch/main/graph/badge.svg)](https://codecov.io/gh/Hcagil/esd-crm)

## 🚀 Features

- **Modern Tech Stack**: React Native with Expo for cross-platform development
- **TypeScript**: Full type safety and improved developer experience
- **Testing**: Comprehensive unit and integration testing with Jest
- **CI/CD**: Automated testing and deployment with GitHub Actions
- **Code Quality**: ESLint and Prettier for consistent code style
- **Agile Workflow**: Issue templates, PR templates, and project boards

## 📱 Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Testing**: Jest, React Native Testing Library
- **Code Quality**: ESLint, Prettier
- **CI/CD**: GitHub Actions, EAS Build
- **Package Manager**: npm

## 🛠️ Development Setup

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Hcagil/esd-crm.git
   cd esd-crm
   ```

2. **Install dependencies**

   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on specific platforms**

   ```bash
   # Android
   npm run android

   # iOS
   npm run ios

   # Web
   npm run web
   ```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure

- Unit tests: `src/**/__tests__/**/*.test.{ts,tsx}`
- Test utilities: `src/test-utils/`
- Coverage reports: `coverage/`

## 🔍 Code Quality

### Linting and Formatting

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type checking
npm run type-check
```

### Pre-commit Hooks

The project uses ESLint and Prettier to maintain code quality. All code is automatically formatted and linted before commits.

## 🚀 Deployment

### EAS Build Configuration

The project uses Expo Application Services (EAS) for building and deployment:

- **Development**: Internal distribution for testing
- **Preview**: Internal distribution for stakeholder review
- **Production**: App store distribution

### Environment Setup

1. Install EAS CLI: `npm install -g eas-cli`
2. Login to Expo: `eas login`
3. Configure build: `eas build:configure`

### Building

```bash
# Development build
eas build --profile development

# Preview build
eas build --profile preview

# Production build
eas build --profile production
```

## 📋 CI/CD Pipeline

The project includes a comprehensive CI/CD pipeline that:

1. **Continuous Integration**
   - Runs on every push and pull request
   - Executes linting, type checking, and tests
   - Generates coverage reports

2. **Continuous Deployment**
   - Builds Android and iOS apps on main branch
   - Automated deployment to preview environments
   - Production builds triggered by releases

### Required Secrets

Configure these secrets in your GitHub repository:

- `EXPO_TOKEN`: Expo authentication token

## 📁 Project Structure

```
esd-crm/
├── .github/                 # GitHub configurations
│   ├── workflows/          # CI/CD workflows
│   ├── ISSUE_TEMPLATE/     # Issue templates
│   └── pull_request_template.md
├── .vscode/                # VS Code configurations
├── src/                    # Source code
│   ├── components/         # Reusable components
│   ├── screens/           # Screen components
│   ├── navigation/        # Navigation configuration
│   ├── services/          # API and business logic
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── types/             # TypeScript type definitions
│   ├── test-utils/        # Testing utilities
│   └── __tests__/         # Test files
├── assets/                # Static assets
├── docs/                  # Documentation
├── coverage/              # Test coverage reports
├── .eslintrc.js          # ESLint configuration
├── .prettierrc.js        # Prettier configuration
├── jest.config.js        # Jest configuration
├── eas.json              # EAS Build configuration
├── app.json              # Expo configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## 🏃‍♂️ Agile Development

### Issue Management

- Use issue templates for bug reports and feature requests
- Label issues appropriately (bug, enhancement, documentation)
- Assign issues to team members and projects

### Pull Request Workflow

1. Create feature branch from `develop`
2. Make changes with descriptive commits
3. Open PR using the provided template
4. Ensure all CI checks pass
5. Request reviews from team members
6. Merge after approval

### Sprint Planning

- Use GitHub Projects for sprint management
- Create milestones for releases
- Track progress with project boards

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards

- Follow TypeScript best practices
- Write comprehensive tests for new features
- Maintain code coverage above 80%
- Use meaningful commit messages
- Follow the established folder structure

## 📚 Documentation

- [Architecture Guide](docs/architecture.md)
- [API Documentation](docs/api.md)
- [Testing Guide](docs/testing.md)
- [Deployment Guide](docs/deployment.md)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Development Team**: [Your Team]
- **Product Owner**: [Product Owner]
- **Scrum Master**: [Scrum Master]

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [documentation](docs/)
2. Search existing [issues](https://github.com/Hcagil/esd-crm/issues)
3. Create a new issue using the appropriate template

---

**Happy Coding! 🚀**
