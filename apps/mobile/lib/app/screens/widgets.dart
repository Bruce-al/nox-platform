import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class GlassCard extends StatelessWidget {
  const GlassCard({super.key, required this.child, this.onTap});
  final Widget child;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(24),
      child: Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: AppTheme.panel.withOpacity(.78),
          borderRadius: BorderRadius.circular(24),
          border: Border.all(color: Colors.white.withOpacity(.10)),
        ),
        child: child,
      ),
    );
  }
}

class NoxShell extends StatelessWidget {
  const NoxShell({super.key, required this.title, required this.child});
  final String title;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(18),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Text('NOX', style: TextStyle(fontSize: 34, fontWeight: FontWeight.w900, letterSpacing: 8)),
            Text(title, style: TextStyle(color: Colors.white.withOpacity(.58))),
            const SizedBox(height: 22),
            Expanded(child: child),
          ]),
        ),
      ),
    );
  }
}

