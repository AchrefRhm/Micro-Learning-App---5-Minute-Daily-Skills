# Contributing to Micro-Learning App

Thank you for your interest in contributing to the Micro-Learning App! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### 🐛 Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title** describing the issue
- **Detailed description** of the problem
- **Steps to reproduce** the behavior
- **Expected vs actual behavior**
- **Screenshots** if applicable
- **Environment details** (browser, OS, etc.)

### 💡 Suggesting Features

Feature suggestions are welcome! Please:

- Check existing feature requests first
- Provide a clear description of the feature
- Explain the use case and benefits
- Consider the implementation complexity

### 🔧 Code Contributions

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes** following our coding standards
4. **Test thoroughly** across different browsers
5. **Commit with clear messages** (`git commit -m 'Add amazing feature'`)
6. **Push to your branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

## 📝 Development Guidelines

### Code Style

- Use **TypeScript** for type safety
- Follow **React best practices**
- Use **functional components** with hooks
- Implement **responsive design** principles
- Add **meaningful comments** for complex logic

### Component Structure

```typescript
// Component template
import React from 'react';
import { IconName } from 'lucide-react';

interface ComponentProps {
  // Define props with clear types
}

const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Component logic here
  
  return (
    <div className="responsive-classes">
      {/* JSX content */}
    </div>
  );
};

export default Component;
```

### Styling Guidelines

- Use **Tailwind CSS** utility classes
- Follow the **8px spacing system**
- Maintain **consistent color palette**
- Ensure **accessibility** standards
- Test on **multiple screen sizes**

## 🧪 Testing

- Test your changes across different browsers
- Verify responsive design on mobile devices
- Check accessibility with screen readers
- Ensure smooth animations and transitions

## 📚 Documentation

- Update README.md if adding new features
- Add inline comments for complex functions
- Update type definitions when needed
- Include examples for new components

## 🎯 Pull Request Process

1. **Update documentation** as needed
2. **Add tests** for new functionality
3. **Ensure responsive design** works properly
4. **Check for accessibility** compliance
5. **Request review** from maintainers

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on Chrome
- [ ] Tested on Firefox
- [ ] Tested on Safari
- [ ] Mobile responsive
- [ ] Accessibility checked

## Screenshots
Include screenshots for UI changes
```

## 🏷️ Commit Message Format

Use clear, descriptive commit messages:

```
type(scope): description

Examples:
feat(dashboard): add progress visualization
fix(quiz): resolve answer selection bug
docs(readme): update installation instructions
style(components): improve button hover states
```

## 🌟 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Special thanks in project documentation

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For questions and general discussion
- **Email**: For private inquiries

## 📄 Code of Conduct

Please note that this project follows a Code of Conduct. By participating, you agree to uphold this code:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect different viewpoints and experiences

Thank you for contributing to making learning more accessible and engaging! 🚀