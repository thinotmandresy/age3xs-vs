include "mercenaries.xs";

/* ----------------------------------------------------------------------------
  Long long comment that RM scripters kinda love doing for some reason
  but AI scripters prefer // line comments.
  Don't listen to me, I'm just writing nonsense, these are not facts.
  I just wanted to make this comment long enough.
---------------------------------------------------------------------------- */

extern const float PI = 3.141592;
const int cMaxNumRivers = 3;
int gNumAreas = 0;

mutable int overridableFunction(int bar = -1)
{
  return (-1);
}

mutable void doSomething(void) {}

void main(void)
{
  rmEcho("Starting random map generation");
  if (cRandomMapName == "amazonia")
    doSomething();
  else if (false)
    gNumAreas++;
  else
    rmEcho("Well we won't do anything anyway");
}

int overridableFunction(int bar = -1)
{
  return (rmRandFloat(0.0, bar)); // Gets converted to int
}

void doSomething(void)
{
  while (true)
  {
    break; // Do nothing, actually.
  }

  for (i = 0; < cNumberPlayers)
  {
    // Nope, this is not a syntax error. XS is THIS peculiar.
  }

  goto skipMessage;

  rmEcho("Hello World!");

  label skipMessage;

  switch(overridableFunction(3))
  {
    case -1: // sshhh
    {
      rmEcho("Cases must have curly brackets");
      break; // Cases must have break
    }
    default:
    {
      break;
    }
  }

  // So we really did nothing, huh?
}

rule MyRule
active
runImmediately
minInterval 1
maxInterval 5
priority 100
group TestRules
{
  rmEcho("Rules are valid in RMs but do nothing");
  static int count = 0;

  count++;
  rmEcho("This is call #" + count);
}
