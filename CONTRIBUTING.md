# Contribution Guidelines

## Code Standards

### JavaScript/React
- Use ES6+ features
- Prefer functional components with hooks
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Keep components small and focused

### CSS/Tailwind
- Use Tailwind utility classes
- Avoid custom CSS unless necessary
- Follow mobile-first design approach
- Use CSS variables for custom values

### Database/Mongoose
- Always include validation on schemas
- Use proper indexes for frequently queried fields
- Use meaningful field names
- Include timestamps on all collections

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Code change that improves performance
- `test`: Adding or updating tests
- `chore`: Changes to build process, dependencies, etc.

### Example
```
feat(auth): add JWT token refresh endpoint

- Implement refresh token mechanism
- Add refresh token to response
- Set secure httpOnly cookie

Fixes #123
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit using proper format
5. Push to your fork
6. Open a Pull Request with description

## Testing

Before submitting a PR:
- [ ] Run `npm run lint`
- [ ] Run `npm test`
- [ ] Test manually in browser/Postman
- [ ] Update documentation if needed

## Code Review

- Be respectful in reviews
- Focus on code, not the author
- Suggest improvements, don't demand
- Acknowledge good work

---

Thank you for contributing! 🎉
