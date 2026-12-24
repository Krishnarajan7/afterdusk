import 'package:flutter/material.dart';

class CartButton extends StatelessWidget {
  const CartButton({super.key, required this.count, this.onTap});

  final int count;
  final VoidCallback? onTap;

  // Large counts are shortened so the badge stays round.
  String get label => count > 99 ? '99+' : '$count';

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return InkWell(
      onTap: count == 0 ? null : onTap,
      child: Padding(
        padding: const EdgeInsets.all(12.0),
        child: Text(
          'Cart ($label)',
          style: theme.textTheme.titleMedium,
        ),
      ),
    );
  }
}
