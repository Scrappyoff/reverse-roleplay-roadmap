#!/usr/bin/perl
# Recalcule les % du README : par étape = ✅ / toutes les tâches ; global = moyenne pondérée (<!-- poids N -->).
# Usage : perl outils/pourcents.pl README.md
use strict; use warnings; use utf8;
binmode STDOUT, ':encoding(UTF-8)';
my $f = shift or die "fichier ?\n";
open my $in, '<:encoding(UTF-8)', $f or die $!; my @l = <$in>; close $in;
my (@steps, $cur);
for my $i (0..$#l) {
  if ($l[$i] =~ /^## \d+\. .* \(\d+ %\)\s*$/) { $cur = { line => $i, w => 1, done => 0, all => 0 }; push @steps, $cur; next }
  next unless $cur;
  if ($l[$i] =~ /^<!-- poids (\d+) -->/) { $cur->{w} = $1; next }
  if ($l[$i] =~ /^- (✅|🔧|⏳)/) { $cur->{all}++; $cur->{done}++ if $1 eq '✅' }
  if ($l[$i] =~ /^---/) { $cur = undef }
}
my ($sw, $sp) = (0, 0);
for my $s (@steps) {
  my $p = $s->{all} ? int(100 * $s->{done} / $s->{all} + 0.5) : 0;
  $l[$s->{line}] =~ s/\(\d+ %\)\s*$/($p %)\n/;
  $sw += $s->{w}; $sp += $s->{w} * $p;
  printf "%-60s %3d %% (%d/%d, poids %d)\n", substr($l[$s->{line}], 3, 58) =~ s/\n//r, $p, $s->{done}, $s->{all}, $s->{w};
}
my $g = $sw ? int($sp / $sw + 0.5) : 0;
my $bar = ('█' x int($g / 5)) . ('░' x (20 - int($g / 5)));
for (@l) {
  s/^\*\*Avancement global : \d+ %\*\*/**Avancement global : $g %**/;
  s/^`[█░]+` \d+ %/`$bar` $g %/;
}
open my $out, '>:encoding(UTF-8)', $f or die $!; print $out @l; close $out;
print "GLOBAL $g %\n";
