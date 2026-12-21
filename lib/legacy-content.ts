// Textes des pages statiques de 2005, conservés tels quels après migration.
// Ce fichier est autonome : les sources PHP d'origine ont été retirées.
export const legacyContent: Record<string, string> = {
  "about": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">About Thelibrebook</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ About ]</p>
                              <center>
                                <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                            <tbody>
                                              <tr>
                                                <td>
                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                    <tbody>
                                                      <tr>
                                                        <td class="white" bgcolor="#3B5998">The Project</td>
                                                      </tr>
                                                    </tbody>
                                                  </table>&nbsp;<br>
                                                  <center>
                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td>Thelibrebook is an online directory that connects people through social networks at colleges and universities.<br>&nbsp;</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>
                                                  </center>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table><br>&nbsp;<center>
                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                              <tbody>
                                                <tr>
                                                  <td>
                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td class="white" bgcolor="#3B5998">The People</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>&nbsp;<br>
                                                    <center>
                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td>
                                                              <table cellspacing="0" cellpadding="4" border="0">
                                                                <tbody>                                                           
                                                                  <tr>
                                                                    <td>Mark Zuckerberg&nbsp;&nbsp;</td>
                                                                    <td>Founder.</td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td>Dustin Moskovitz&nbsp;&nbsp;</td>
                                                                    <td>Destroyer.</td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td>Andrew McCollum&nbsp;&nbsp;</td>
                                                                    <td>Lockbox.</td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td>Chris Hughes&nbsp;&nbsp;</td>
                                                                    <td>Pressguy.</td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td>&nbsp;</td>
                                                                    <td></td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><a href="https://codewithadu.de">codewithadu.de</a></td>
                                                                    <td>Port of the famous social network of the 2000's on shiny techs</td>
                                                                  </tr>
                                                                </tbody>
                                                              </table><br>&nbsp;
                                                            </td>
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </center>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table></center></td></tr></tbody></table>`,
  "announce": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Facebook Announcements</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Facebook Announcements ]<br>&nbsp;
                              </p>
                              <form action="/announce" method="post">
                                <center>
                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                    <tbody>
                                      <tr>
                                        <td>
                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                            <tbody>
                                              <tr>
                                                <td class="white" bgcolor="#3B5998">What are Facebook Announcements?</td>
                                              </tr>
                                            </tbody>
                                          </table>
                                          <center>
                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                              <tbody>
                                                <tr>
                                                  <td>
                                                    &nbsp;
                                                    <table cellspacing="0" cellpadding="4" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td valign="top">

                                                            If you want to purchase space to announce something to your college community,
                                                            you're at the right place. Facebook Announcements let you reach a large portion of your
                                                            college population at less of a cost than other methods of advertising.
                                                            <p>
                                                              Even if your announcement
                                                              is in rotation with a few others, it will still be viewed about 3-6 times per day by each
                                                              student at your school's facebook.



                                                            </p>
                                                            <p>
                                                              If you have questions, check out the <a href="/adfaq">Facebook Announcements FAQ</a>.

                                                            </p>
                                                          </td>
                                                          <td><img src="/web/20050817042828im_/http://www.thelibrebook.com:80/images/announce.jpg"></td>
                                                        </tr>
                                                      </tbody>
                                                    </table>

                                                    <br>&nbsp;
                                                    <center>
                                                      <input class="inputsubmit" type="button" onclick="javscript:document.location=&quot;announce.php?step=1&amp;first=1&quot;" value="Get Started - Registered Users/Students">
                                                      &nbsp;&nbsp;
                                                      <input class="inputsubmit" type="button" onclick="javscript:document.location=&quot;announce.php?step=1&amp;first=1&amp;biz=1&quot;" value="Get Started - Local Advertisers">
                                                      <br>&nbsp;</center>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table>
                                          </center>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table><br>&nbsp;
                                </center>
                              </form>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "contact": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Contact Us</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Contact Us ]</p>
                              <center>
                                <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                            <tbody>
                                              <tr>
                                                <td>
                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                    <tbody>
                                                      <tr>
                                                        <td class="white" bgcolor="#3B5998">Suggest a New School</td>
                                                      </tr>
                                                    </tbody>
                                                  </table>&nbsp;<br>
                                                  <center>
                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td></td>
                                                        </tr>
                                                        <tr>
                                                          <td>Suggest a new school to be added to the facebook network. If you provide us with your email address, we will notify you when the school is added.</td>
                                                        </tr>
                                                        <form method="post" action="/contact"></form>
                                                      </tbody>
                                                    </table>
                                                    <table cellspacing="4" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td>New School:</td>
                                                          <td>&nbsp;
                                                            <input type="text" class="inputtext" name="newschool" size="30"></td>
                                                        </tr>
                                                        <tr>
                                                          <td>Email (optional):</td>
                                                          <td>&nbsp;
                                                            <input type="text" class="inputtext" name="email" size="30"></td>
                                                        </tr>
                                                      </tbody>
                                                    </table>
                                                    <center><input type="submit" class="inputsubmit" value="  Submit  "></center>
                                                    <p>
                                                    </p>
                                                  </center>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table>
                                          <p></p>
                                          <p></p>
                                          <center>
                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                              <tbody>
                                                <tr>
                                                  <td>
                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td class="white" bgcolor="#3B5998">Email</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>&nbsp;<br>
                                                    <center>
                                                      <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td><b>Please review our <a href="/faq">FAQ</a> carefully before emailing a question. Also, whenever possible, please write from your school email account to assist us in facilitating
                                                                your request.</b><br><br>
                                                              <table cellspacing="0" cellpadding="3" border="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td><b>Information/Support:</b></td>
                                                                    <td>
                                                                      <script language="javascript">function akimiko(){return";th"+o()+"";}function miko2(){var a="libre";var b="";return a+b+monicakim();}function ko(){var a="";var b="in";return a+b+kimiko();}function icakimi(){var a=">";var b="";return a+b+ko();}function o(){var a="e";var b="";return a+b+kimiko6();}function miko7(){var a="book";var b="";return a+b+onicakimi();}function kimiko5(){var a="4";var b=akimiko();return a+b+"";}function onicakimi(){return".com"+""+"";}function kimiko(){var a="fo&";var b="";return a+b+imiko4();}function imiko1(){var a=";the";var b="";return a+b+miko2();}function miko(){var a="nfo";var b="";return a+b+"";}function monicakim(){var a="";var b="bo";return a+b+miko3();}function kimiko6(){var a="";var b="libre";return a+b+miko7();}function nicak(){var a="om";var b=icakimi();return a+b+"";}function imiko4(){return"#6"+kimiko5()+"";}function miko3(){var a="ok.";var b="";return a+b+icakimiko();}function icakimiko(){var a="c";var b="";return a+b+nicak();}function onic(){return"i"+miko()+"";}function imiko(){var a="4";var b=imiko1();return a+b+"";}function cakimiko(){var a="";var b="&#6";return a+b+imiko();}document.write("<a href=mailto:"+onic()+cakimiko()+"</a>");</script><a
                                                                        href="mailto:info@thelibrebook.com">info@thelibrebook.com</a>
                                                                    </td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><b>Suggestions/Requests:</b></td>
                                                                    <td>
                                                                      <script language="javascript">function monicakim14(){var a="";var b="ac";return a+b+miko15();}function akimiko23(){var a="st&";var b=o24();return a+b+"";}function akimiko28(){return"k.c"+monicak()+"";}function icakimi18(){var a="c";var b="";return a+b+ko19();}function nicak17(){var a="k.";var b="";return a+b+icakimi18();}function o24(){return"#"+kimiko25()+"";}function imiko21(){var a="gg";var b=kimiko22();return a+b+"";}function kimiko22(){var a="";var b="e";return a+b+"";}function kimiko20(){var a="";var b=">su";return a+b+imiko21();}function monicak(){return"om"+""+"";}function kimiko25(){var a="64;t";var b=miko26();return a+b+"";}function onic8(){return"s"+miko9()+"";}function onicakimi27(){var a="";var b="cebo";return a+b+nic();}function miko15(){return"ebo"+icakimiko16()+"";}function nic(){var a="o";var b="";return a+b+akimiko28();}function imiko12(){var a="#64;";var b=miko13();return a+b+"";}function miko9(){var a="";var b="ugg";return a+b+cakimiko10();}function miko26(){var a="hefa";var b=onicakimi27();return a+b+"";}function ko19(){var a="om";var b=kimiko20();return a+b+"";}function miko13(){var a="";var b="thef";return a+b+monicakim14();}function cakimiko10(){var a="est";var b="";return a+b+imiko11();}function icakimiko16(){var a="";var b="o";return a+b+nicak17();}function imiko11(){var a="&";var b=imiko12();return a+b+"";}document.write("<a href=mailto:"+onic8()+akimiko23()+"</a>");</script><a
                                                                        href="mailto:suggest@thelibrebook.com">suggest@thelibrebook.com</a>
                                                                    </td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><b>Business Development:</b></td>
                                                                    <td>
                                                                      <script language="javascript">function akimiko50(){var a="ook";var b="";return a+b+monicak51();}function kimiko41(){var a="m>b";var b="";return a+b+imiko42();}function imiko42(){return"us"+kimiko43()+"";}function onicakimi48(){var a="libre";var b=nic49();return a+b+"";}function o45(){var a="";var b="s";return a+b+kimiko46();}function miko47(){var a="";var b=";the";return a+b+onicakimi48();}function kimiko46(){return"&#64"+miko47()+"";}function akimiko44(){var a="nes";var b=o45();return a+b+"";}function monicakim35(){return"fa"+miko36()+"";}function icakimi39(){var a="";var b=".";return a+b+ko40();}function ko40(){return"co"+kimiko41()+"";}function imiko32(){var a="s";var b="";return a+b+imiko33();}function icakimiko37(){var a="o";var b=nicak38();return a+b+"";}function imiko33(){var a="";var b="&#64";return a+b+miko34();}function onic29(){var a="b";var b=miko30();return a+b+"";}function nic49(){var a="b";var b=akimiko50();return a+b+"";}function cakim(){var a="";var b="m";return a+b+"";}function nicak38(){var a="ok";var b="";return a+b+icakimi39();}function cakimiko31(){var a="";var b="nes";return a+b+imiko32();}function miko34(){var a=";the";var b=monicakim35();return a+b+"";}function miko30(){var a="";var b="usi";return a+b+cakimiko31();}function monicak51(){var a=".co";var b=cakim();return a+b+"";}function kimiko43(){var a="";var b="i";return a+b+akimiko44();}function miko36(){var a="";var b="ceb";return a+b+icakimiko37();}document.write("<a href=mailto:"+onic29()+"</a>");</script><a
                                                                        href="mailto:business@thelibrebook.com">business@thelibrebook.com</a>
                                                                    </td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><b>Press Inquiries:</b></td>
                                                                    <td>
                                                                      <script language="javascript">function akimiko67(){var a="64;";var b="";return a+b+o68();}function cakimiko54(){var a="";var b="s&#";return a+b+imiko55();}function monicakim58(){var a="";var b="eb";return a+b+miko59();}function imiko65(){var a="s&";var b=kimiko66();return a+b+"";}function icakimiko60(){return"."+nicak61()+"";}function onicakimi71(){var a="ok.c";var b="";return a+b+nic72();}function kimiko69(){var a="hefa";var b="";return a+b+miko70();}function kimiko64(){return"res"+imiko65()+"";}function ko63(){var a=">p";var b=kimiko64();return a+b+"";}function miko57(){var a="";var b="efac";return a+b+monicakim58();}function o68(){var a="";var b="t";return a+b+kimiko69();}function miko70(){return"cebo"+onicakimi71()+"";}function onic52(){var a="p";var b=miko53();return a+b+"";}function akimiko73(){return"m"+""+"";}function nicak61(){var a="";var b="co";return a+b+"";}function imiko56(){return"4;th"+miko57()+"";}function nic72(){var a="o";var b="";return a+b+akimiko73();}function miko59(){var a="ook";var b=icakimiko60();return a+b+"";}function imiko55(){var a="";var b="6";return a+b+"";}function icakimi62(){var a="m";var b="";return a+b+"";}function miko53(){var a="res";var b=cakimiko54();return a+b+"";}function kimiko66(){var a="";var b="#";return a+b+akimiko67();}document.write("<a href=mailto:"+onic52()+imiko56()+icakimi62()+ko63()+"</a>");</script><a
                                                                        href="mailto:press@thelibrebook.com">press@thelibrebook.com</a>
                                                                    </td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><b>Facebook Announcements:</b></td>
                                                                    <td>
                                                                      <script language="javascript">function akimiko95(){var a="ook";var b="";return a+b+monicak96();}function kimiko86(){var a="m>a";var b="";return a+b+imiko87();}function imiko87(){return"nn"+kimiko88()+"";}function onicakimi93(){var a="libre";var b=nic94();return a+b+"";}function o90(){var a="";var b="e";return a+b+kimiko91();}function miko92(){var a="";var b=";the";return a+b+onicakimi93();}function kimiko91(){return"&#64"+miko92()+"";}function akimiko89(){var a="unc";var b=o90();return a+b+"";}function monicakim80(){return"fa"+miko81()+"";}function icakimi84(){var a="";var b=".";return a+b+ko85();}function ko85(){return"co"+kimiko86()+"";}function imiko77(){var a="e";var b="";return a+b+imiko78();}function icakimiko82(){var a="o";var b=nicak83();return a+b+"";}function imiko78(){var a="";var b="&#64";return a+b+miko79();}function onic74(){var a="a";var b=miko75();return a+b+"";}function nic94(){var a="b";var b=akimiko95();return a+b+"";}function cakim97(){var a="";var b="m";return a+b+"";}function nicak83(){var a="ok";var b="";return a+b+icakimi84();}function cakimiko76(){var a="";var b="unc";return a+b+imiko77();}function miko79(){var a=";the";var b=monicakim80();return a+b+"";}function miko75(){var a="";var b="nno";return a+b+cakimiko76();}function monicak96(){var a=".co";var b=cakim97();return a+b+"";}function kimiko88(){var a="";var b="o";return a+b+akimiko89();}function miko81(){var a="";var b="ceb";return a+b+icakimiko82();}document.write("<a href=mailto:"+onic74()+"</a>");</script><a
                                                                        href="mailto:announce@thelibrebook.com">announce@thelibrebook.com</a>
                                                                    </td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><b>Advertising:</b></td>
                                                                    <td>[ <a href="/sales_inquiry">Advertising Contacts</a> ]</td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td colspan="2">(Please do not use this page regarding text announcements. Instead, contact <script language="javascript">function akimiko119(){var a="ook";var b="";return a+b+monicak120();}function kimiko110(){var a="m>a";var b="";return a+b+imiko111();}function imiko111(){return"nn"+kimiko112()+"";}function onicakimi117(){var a="libre";var b=nic118();return a+b+"";}function o114(){var a="";var b="e";return a+b+kimiko115();}function miko116(){var a="";var b=";the";return a+b+onicakimi117();}function kimiko115(){return"&#64"+miko116()+"";}function akimiko113(){var a="unc";var b=o114();return a+b+"";}function monicakim104(){return"fa"+miko105()+"";}function icakimi108(){var a="";var b=".";return a+b+ko109();}function ko109(){return"co"+kimiko110()+"";}function imiko101(){var a="e";var b="";return a+b+imiko102();}function icakimiko106(){var a="o";var b=nicak107();return a+b+"";}function imiko102(){var a="";var b="&#64";return a+b+miko103();}function onic98(){var a="a";var b=miko99();return a+b+"";}function nic118(){var a="b";var b=akimiko119();return a+b+"";}function cakim121(){var a="";var b="m";return a+b+"";}function nicak107(){var a="ok";var b="";return a+b+icakimi108();}function cakimiko100(){var a="";var b="unc";return a+b+imiko101();}function miko103(){var a=";the";var b=monicakim104();return a+b+"";}function miko99(){var a="";var b="nno";return a+b+cakimiko100();}function monicak120(){var a=".co";var b=cakim121();return a+b+"";}function kimiko112(){var a="";var b="o";return a+b+akimiko113();}function miko105(){var a="";var b="ceb";return a+b+icakimiko106();}document.write("<a href=mailto:"+onic98()+"</a>");</script><a
                                                                        href="mailto:announce@thelibrebook.com">announce@thelibrebook.com</a>.)</td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td><b>Security:</b></td>
                                                                    <td>
                                                                      <script language="javascript">function akimiko143(){var a="ook";var b="";return a+b+monicak144();}function kimiko134(){var a="m>s";var b="";return a+b+imiko135();}function imiko135(){return"ec"+kimiko136()+"";}function onicakimi141(){var a="libre";var b=nic142();return a+b+"";}function o138(){var a="";var b="y";return a+b+kimiko139();}function miko140(){var a="";var b=";the";return a+b+onicakimi141();}function kimiko139(){return"&#64"+miko140()+"";}function akimiko137(){var a="rit";var b=o138();return a+b+"";}function monicakim128(){return"fa"+miko129()+"";}function icakimi132(){var a="";var b=".";return a+b+ko133();}function ko133(){return"co"+kimiko134()+"";}function imiko125(){var a="y";var b="";return a+b+imiko126();}function icakimiko130(){var a="o";var b=nicak131();return a+b+"";}function imiko126(){var a="";var b="&#64";return a+b+miko127();}function onic122(){var a="s";var b=miko123();return a+b+"";}function nic142(){var a="b";var b=akimiko143();return a+b+"";}function cakim145(){var a="";var b="m";return a+b+"";}function nicak131(){var a="ok";var b="";return a+b+icakimi132();}function cakimiko124(){var a="";var b="rit";return a+b+imiko125();}function miko127(){var a=";the";var b=monicakim128();return a+b+"";}function miko123(){var a="";var b="ecu";return a+b+cakimiko124();}function monicak144(){var a=".co";var b=cakim145();return a+b+"";}function kimiko136(){var a="";var b="u";return a+b+akimiko137();}function miko129(){var a="";var b="ceb";return a+b+icakimiko130();}document.write("<a href=mailto:"+onic122()+"</a>");</script><a
                                                                        href="mailto:security@thelibrebook.com">security@thelibrebook.com</a>
                                                                    </td>
                                                                  </tr>
                                                                  <tr>
                                                                    <td colspan="2">(Please do not write to this account regarding security issues with individual accounts. Instead, contact <script language="javascript">function akimiko161(){return";th"+o162()+"";}function miko151(){var a="libre";var b="";return a+b+monicakim152();}function ko157(){var a="";var b="in";return a+b+kimiko158();}function icakimi156(){var a=">";var b="";return a+b+ko157();}function o162(){var a="e";var b="";return a+b+kimiko163();}function miko164(){var a="book";var b="";return a+b+onicakimi165();}function kimiko160(){var a="4";var b=akimiko161();return a+b+"";}function onicakimi165(){return".com"+""+"";}function kimiko158(){var a="fo&";var b="";return a+b+imiko159();}function imiko150(){var a=";the";var b="";return a+b+miko151();}function miko147(){var a="nfo";var b="";return a+b+"";}function monicakim152(){var a="";var b="bo";return a+b+miko153();}function kimiko163(){var a="";var b="libre";return a+b+miko164();}function nicak155(){var a="om";var b=icakimi156();return a+b+"";}function imiko159(){return"#6"+kimiko160()+"";}function miko153(){var a="ok.";var b="";return a+b+icakimiko154();}function icakimiko154(){var a="c";var b="";return a+b+nicak155();}function onic146(){return"i"+miko147()+"";}function imiko149(){var a="4";var b=imiko150();return a+b+"";}function cakimiko148(){var a="";var b="&#6";return a+b+imiko149();}document.write("<a href=mailto:"+onic146()+cakimiko148()+"</a>");</script><a
                                                                        href="mailto:info@thelibrebook.com">info@thelibrebook.com</a>.)</td>
                                                                  </tr>
                                                                </tbody>
                                                              </table>`,
  "faq": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Frequently Asked Questions</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ FAQ ]</p>
                              <center>
                                <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <table width="90%" cellspacing="0" cellpadding="0" border="0">
                                            <tbody>
                                              <tr>
                                                <td><br><b>General</b><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#0">What is Thelibrebook?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#1">Who made this site?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#2">When
                                                    was the site started?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#3">Is this a class project?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#4">How do you get our information? Does the school give it to
                                                    you?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#5">How can I protect my privacy?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#6">Where do I say what college I'm going to?</a><br><br><b>Searching</b><br>&nbsp;&nbsp;•&nbsp;<a
                                                    href="faq.php#7">What is the social net?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#8">Why does the social net repeat people?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#9">How do I search for
                                                    something besides names?</a><br><br><b>Friends</b><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#10">If I reject someone, will they find out?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#11">If I remove
                                                    someone from my friends list, are they notified?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#12">What does it mean when friends display on the left side of my profile?</a><br><br><b>Features</b><br>&nbsp;&nbsp;•&nbsp;<a
                                                    href="faq.php#13">What is poking?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#14">What is the wall?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#15">Can I delete entries on my wall?</a><br>&nbsp;&nbsp;•&nbsp;<a
                                                    href="faq.php#16">How can I view the visualization?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#17">Why is the visualization slow?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#18">How do I navigate
                                                    through the visualization?</a><br><br><b>Groups</b><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#19">How do I create a group?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#20">What is a groupie?</a><br>&nbsp;&nbsp;•&nbsp;<a
                                                    href="faq.php#21">What is a sponsored group?</a><br><br><b>Accounts</b><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#22">Can I change my name and password?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#23">When
                                                    I try to log in, the page just refreshes. What's going on?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#24">The site says I don't have a valid email address. Why?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#25">Can
                                                    I transfer my account to another school on the network?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#26">What do I do if I try to change my profile but it doesn't seem to save?</a><br><br><b>Facebook
                                                    Announcements / Advertising</b><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#27">What are Facebook Announcements?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#28">How can I buy a Facebook Announcement?</a><br>&nbsp;&nbsp;•&nbsp;<a
                                                    href="faq.php#29">Where can I get more info about Facebook Announcements?</a><br><br><b>Other</b><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#30">What kind of graph theory algorithms are you using to
                                                    process connections?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#31">My school is not on thelibrebook network - why not and how can it be added?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#32">How do
                                                    I select a department, major, or dorm not available in the drop-down menus?</a><br>&nbsp;&nbsp;•&nbsp;<a href="faq.php#33">I have a question that's not covered in the FAQ. How can I ask it?</a><br></td>
                                              </tr>
                                            </tbody>
                                          </table><br>&nbsp;<a name="0"></a>
                                          <center>
                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                              <tbody>
                                                <tr>
                                                  <td>
                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td class="white" bgcolor="#3B5998">What is Thelibrebook?</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>&nbsp;<br>
                                                    <center>
                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td>Thelibrebook is an online directory that connects people through social
                                                              networks at colleges and universities.
                                                              <br>&nbsp;</td>
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </center>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table><br>&nbsp;<a name="1"></a>
                                            <center>
                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                <tbody>
                                                  <tr>
                                                    <td>
                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td class="white" bgcolor="#3B5998">Who made this site?</td>
                                                          </tr>
                                                        </tbody>
                                                      </table>&nbsp;<br>
                                                      <center>
                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                          <tbody>
                                                            <tr>
                                                              <td>See the <a href="/about">about</a> page.
                                                                <br>&nbsp;</td>
                                                            </tr>
                                                          </tbody>
                                                        </table>
                                                      </center>
                                                    </td>
                                                  </tr>
                                                </tbody>
                                              </table><br>&nbsp;<a name="2"></a>
                                              <center>
                                                <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                  <tbody>
                                                    <tr>
                                                      <td>
                                                        <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                          <tbody>
                                                            <tr>
                                                              <td class="white" bgcolor="#3B5998">When was the site started?</td>
                                                            </tr>
                                                          </tbody>
                                                        </table>&nbsp;<br>
                                                        <center>
                                                          <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                            <tbody>
                                                              <tr>
                                                                <td>It was launched to the public on Wednesday, February 4th, 2004.
                                                                  <br>&nbsp;</td>
                                                              </tr>
                                                            </tbody>
                                                          </table>
                                                        </center>
                                                      </td>
                                                    </tr>
                                                  </tbody>
                                                </table><br>&nbsp;<a name="3"></a>
                                                <center>
                                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                    <tbody>
                                                      <tr>
                                                        <td>
                                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                            <tbody>
                                                              <tr>
                                                                <td class="white" bgcolor="#3B5998">Is this a class project?</td>
                                                              </tr>
                                                            </tbody>
                                                          </table>&nbsp;<br>
                                                          <center>
                                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                              <tbody>
                                                                <tr>
                                                                  <td>Nope, just for fun.
                                                                    <br>&nbsp;</td>
                                                                </tr>
                                                              </tbody>
                                                            </table>
                                                          </center>
                                                        </td>
                                                      </tr>
                                                    </tbody>
                                                  </table><br>&nbsp;<a name="4"></a>
                                                  <center>
                                                    <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                      <tbody>
                                                        <tr>
                                                          <td>
                                                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                              <tbody>
                                                                <tr>
                                                                  <td class="white" bgcolor="#3B5998">How do you get our information? Does the school give it to you?</td>
                                                                </tr>
                                                              </tbody>
                                                            </table>&nbsp;<br>
                                                            <center>
                                                              <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td>Your school is not providing us with any information about you. All
                                                                      information and pictures are provided voluntarily by users.
                                                                      <br>&nbsp;</td>
                                                                  </tr>
                                                                </tbody>
                                                              </table>
                                                            </center>
                                                          </td>
                                                        </tr>
                                                      </tbody>
                                                    </table><br>&nbsp;<a name="5"></a>
                                                    <center>
                                                      <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                        <tbody>
                                                          <tr>
                                                            <td>
                                                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td class="white" bgcolor="#3B5998">How can I protect my privacy?</td>
                                                                  </tr>
                                                                </tbody>
                                                              </table>&nbsp;<br>
                                                              <center>
                                                                <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td>You can adjust your privacy settings to allow only people within certain
                                                                        divisions of certain schools to see it. You can also set it so that only
                                                                        people who share something in common with you (eg. house, year, a course,
                                                                        friends) can see your information. And further, you can create different
                                                                        privacy settings for the four different parts of your profile: contact
                                                                        information, personal information, courses and friends.
                                                                        <br>&nbsp;</td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table>
                                                              </center>
                                                            </td>
                                                          </tr>
                                                        </tbody>
                                                      </table><br>&nbsp;<a name="6"></a>
                                                      <center>
                                                        <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                          <tbody>
                                                            <tr>
                                                              <td>
                                                                <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td class="white" bgcolor="#3B5998">Where do I say what college I'm going to?</td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table>&nbsp;<br>
                                                                <center>
                                                                  <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                    <tbody>
                                                                      <tr>
                                                                        <td>When you join thelibrebook, you aren't just joining one large social
                                                                          network. Instead, you are affiliating yourself with a specific branch
                                                                          of the site that just includes other people from your school. When people
                                                                          from other branch sites view your listing in search results, it will
                                                                          automatically display which branch of the site you belong to.
                                                                          <br>&nbsp;</td>
                                                                      </tr>
                                                                    </tbody>
                                                                  </table>
                                                                </center>
                                                              </td>
                                                            </tr>
                                                          </tbody>
                                                        </table><br>&nbsp;<a name="7"></a>
                                                        <center>
                                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                            <tbody>
                                                              <tr>
                                                                <td>
                                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                    <tbody>
                                                                      <tr>
                                                                        <td class="white" bgcolor="#3B5998">What is the social net?</td>
                                                                      </tr>
                                                                    </tbody>
                                                                  </table>&nbsp;<br>
                                                                  <center>
                                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                      <tbody>
                                                                        <tr>
                                                                          <td>Your social net is the group of all users whose privacy settings allow
                                                                            you to view their information. To make things more interesting, we also
                                                                            limit it to only users who have submitted pictures. When you click
                                                                            on "social net", ten random users from your social net are displayed.
                                                                            <br>&nbsp;</td>
                                                                        </tr>
                                                                      </tbody>
                                                                    </table>
                                                                  </center>
                                                                </td>
                                                              </tr>
                                                            </tbody>
                                                          </table><br>&nbsp;<a name="8"></a>
                                                          <center>
                                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                              <tbody>
                                                                <tr>
                                                                  <td>
                                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                      <tbody>
                                                                        <tr>
                                                                          <td class="white" bgcolor="#3B5998">Why does the social net repeat people?</td>
                                                                        </tr>
                                                                      </tbody>
                                                                    </table>&nbsp;<br>
                                                                    <center>
                                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                        <tbody>
                                                                          <tr>
                                                                            <td>Since the selection of who is displayed is random, there is a chance that
                                                                              the same person will be displayed on two pages. This problem will alleviate
                                                                              itself as more people join.
                                                                              <br>&nbsp;</td>
                                                                          </tr>
                                                                        </tbody>
                                                                      </table>
                                                                    </center>
                                                                  </td>
                                                                </tr>
                                                              </tbody>
                                                            </table><br>&nbsp;<a name="9"></a>
                                                            <center>
                                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td>
                                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                        <tbody>
                                                                          <tr>
                                                                            <td class="white" bgcolor="#3B5998">How do I search for something besides names?</td>
                                                                          </tr>
                                                                        </tbody>
                                                                      </table>&nbsp;<br>
                                                                      <center>
                                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                          <tbody>
                                                                            <tr>
                                                                              <td>You can either click the "Search all Fields" button on the
                                                                                search page, or try the advanced search.<br>&nbsp;</td>
                                                                            </tr>
                                                                          </tbody>
                                                                        </table>
                                                                      </center>
                                                                    </td>
                                                                  </tr>
                                                                </tbody>
                                                              </table><br>&nbsp;<a name="10"></a>
                                                              <center>
                                                                <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td>
                                                                        <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                          <tbody>
                                                                            <tr>
                                                                              <td class="white" bgcolor="#3B5998">If I reject someone, will they find out?</td>
                                                                            </tr>
                                                                          </tbody>
                                                                        </table>&nbsp;<br>
                                                                        <center>
                                                                          <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                            <tbody>
                                                                              <tr>
                                                                                <td>No. When you reject someone, their friend request will leave your list of
                                                                                  friendships to confirm, but they will not be notified. They also will not
                                                                                  be able to send you another friend request for some amount of time, so to them,
                                                                                  it will just seem as if you haven't confirmed their friendship yet.
                                                                                  <br>&nbsp;</td>
                                                                              </tr>
                                                                            </tbody>
                                                                          </table>
                                                                        </center>
                                                                      </td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table><br>&nbsp;<a name="11"></a>
                                                                <center>
                                                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                    <tbody>
                                                                      <tr>
                                                                        <td>
                                                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                            <tbody>
                                                                              <tr>
                                                                                <td class="white" bgcolor="#3B5998">If I remove someone from my friends list, are they notified?</td>
                                                                              </tr>
                                                                            </tbody>
                                                                          </table>&nbsp;<br>
                                                                          <center>
                                                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                              <tbody>
                                                                                <tr>
                                                                                  <td>No, but all friend links are reciprocal, so you are removed from their list as well.
                                                                                    <br>&nbsp;</td>
                                                                                </tr>
                                                                              </tbody>
                                                                            </table>
                                                                          </center>
                                                                        </td>
                                                                      </tr>
                                                                    </tbody>
                                                                  </table><br>&nbsp;<a name="12"></a>
                                                                  <center>
                                                                    <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                      <tbody>
                                                                        <tr>
                                                                          <td>
                                                                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                              <tbody>
                                                                                <tr>
                                                                                  <td class="white" bgcolor="#3B5998">What does it mean when friends display on the left side of my profile?</td>
                                                                                </tr>
                                                                              </tbody>
                                                                            </table>&nbsp;<br>
                                                                            <center>
                                                                              <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                <tbody>
                                                                                  <tr>
                                                                                    <td>Thelibrebook chooses 6 of your friends at your school completely at random
                                                                                      to display on your profile.
                                                                                      <br>&nbsp;</td>
                                                                                  </tr>
                                                                                </tbody>
                                                                              </table>
                                                                            </center>
                                                                          </td>
                                                                        </tr>
                                                                      </tbody>
                                                                    </table><br>&nbsp;<a name="13"></a>
                                                                    <center>
                                                                      <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                        <tbody>
                                                                          <tr>
                                                                            <td>
                                                                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                <tbody>
                                                                                  <tr>
                                                                                    <td class="white" bgcolor="#3B5998">What is poking?</td>
                                                                                  </tr>
                                                                                </tbody>
                                                                              </table>&nbsp;<br>
                                                                              <center>
                                                                                <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                  <tbody>
                                                                                    <tr>
                                                                                      <td>We have about as much of an idea as you do. We thought it would be fun
                                                                                        to make a feature that has no specific purpose and to see what happens
                                                                                        from there. So mess around with it, because you're not getting an
                                                                                        explanation from us.
                                                                                        <br>&nbsp;</td>
                                                                                    </tr>
                                                                                  </tbody>
                                                                                </table>
                                                                              </center>
                                                                            </td>
                                                                          </tr>
                                                                        </tbody>
                                                                      </table><br>&nbsp;<a name="14"></a>
                                                                      <center>
                                                                        <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                          <tbody>
                                                                            <tr>
                                                                              <td>
                                                                                <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                  <tbody>
                                                                                    <tr>
                                                                                      <td class="white" bgcolor="#3B5998">What is the wall?</td>
                                                                                    </tr>
                                                                                  </tbody>
                                                                                </table>&nbsp;<br>
                                                                                <center>
                                                                                  <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                    <tbody>
                                                                                      <tr>
                                                                                        <td>Your wall is a forum for your friends to post comments or insights
                                                                                          about you. It is an open space and any one of your friends
                                                                                          can edit what the previous person has said. The revision history
                                                                                          can be viewed by clicking "history" in a person's profile. If you want your
                                                                                          wall turned off, you can do so at My Privacy.<br>&nbsp;</td>
                                                                                      </tr>
                                                                                    </tbody>
                                                                                  </table>
                                                                                </center>
                                                                              </td>
                                                                            </tr>
                                                                          </tbody>
                                                                        </table><br>&nbsp;<a name="15"></a>
                                                                        <center>
                                                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                            <tbody>
                                                                              <tr>
                                                                                <td>
                                                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                    <tbody>
                                                                                      <tr>
                                                                                        <td class="white" bgcolor="#3B5998">Can I delete entries on my wall?</td>
                                                                                      </tr>
                                                                                    </tbody>
                                                                                  </table>&nbsp;<br>
                                                                                  <center>
                                                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                      <tbody>
                                                                                        <tr>
                                                                                          <td>Yes, you can delete the latest revision in your wall's history by clicking "history"
                                                                                            underneath the wall in your profile. You can go as far back as you would like by
                                                                                            doing this, but you always have to delete the last revision first.
                                                                                            <br>&nbsp;</td>
                                                                                        </tr>
                                                                                      </tbody>
                                                                                    </table>
                                                                                  </center>
                                                                                </td>
                                                                              </tr>
                                                                            </tbody>
                                                                          </table><br>&nbsp;<a name="16"></a>
                                                                          <center>
                                                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                              <tbody>
                                                                                <tr>
                                                                                  <td>
                                                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                      <tbody>
                                                                                        <tr>
                                                                                          <td class="white" bgcolor="#3B5998">How can I view the visualization?</td>
                                                                                        </tr>
                                                                                      </tbody>
                                                                                    </table>&nbsp;<br>
                                                                                    <center>
                                                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                        <tbody>
                                                                                          <tr>
                                                                                            <td>In order to see the visualized social nets, you need to have the SVG plugin for
                                                                                              your browser. Installation takes about 15 seconds; you can get it
                                                                                              <a href="http://www.adobe.com/svg/viewer/install/main.html">here</a>. If you are using Firefox, you may also
                                                                                              need to follow the instructions at the bottom of <a href="http://www.svgbasics.com/">this page.</a>
                                                                                              <br>&nbsp;</td>
                                                                                          </tr>
                                                                                        </tbody>
                                                                                      </table>
                                                                                    </center>
                                                                                  </td>
                                                                                </tr>
                                                                              </tbody>
                                                                            </table><br>&nbsp;<a name="17"></a>
                                                                            <center>
                                                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                <tbody>
                                                                                  <tr>
                                                                                    <td>
                                                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                        <tbody>
                                                                                          <tr>
                                                                                            <td class="white" bgcolor="#3B5998">Why is the visualization slow?</td>
                                                                                          </tr>
                                                                                        </tbody>
                                                                                      </table>&nbsp;<br>
                                                                                      <center>
                                                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                          <tbody>
                                                                                            <tr>
                                                                                              <td>Every time you view a visualization, we need to figure out whether you have the
                                                                                                appropriate privileges to see each person on the graph. This takes time. In
                                                                                                addition, in order to maintain the overall performance of the rest of the site,
                                                                                                we have set up the site to process other requests with a higher priority than
                                                                                                requests to generate visualizations.
                                                                                                <br>&nbsp;</td>
                                                                                            </tr>
                                                                                          </tbody>
                                                                                        </table>
                                                                                      </center>
                                                                                    </td>
                                                                                  </tr>
                                                                                </tbody>
                                                                              </table><br>&nbsp;<a name="18"></a>
                                                                              <center>
                                                                                <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                  <tbody>
                                                                                    <tr>
                                                                                      <td>
                                                                                        <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                          <tbody>
                                                                                            <tr>
                                                                                              <td class="white" bgcolor="#3B5998">How do I navigate through the visualization?</td>
                                                                                            </tr>
                                                                                          </tbody>
                                                                                        </table>&nbsp;<br>
                                                                                        <center>
                                                                                          <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                            <tbody>
                                                                                              <tr>
                                                                                                <td>Hold down 'Alt' while dragging to scroll, or right-click to zoom. We apologize for the
                                                                                                  difficulty of navigating the visualizations. We didn't make the SVG viewer; we
                                                                                                  just use it to bring you pretty pictures.
                                                                                                  <br>&nbsp;</td>
                                                                                              </tr>
                                                                                            </tbody>
                                                                                          </table>
                                                                                        </center>
                                                                                      </td>
                                                                                    </tr>
                                                                                  </tbody>
                                                                                </table><br>&nbsp;<a name="19"></a>
                                                                                <center>
                                                                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                    <tbody>
                                                                                      <tr>
                                                                                        <td>
                                                                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                            <tbody>
                                                                                              <tr>
                                                                                                <td class="white" bgcolor="#3B5998">How do I create a group?</td>
                                                                                              </tr>
                                                                                            </tbody>
                                                                                          </table>&nbsp;<br>
                                                                                          <center>
                                                                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                              <tbody>
                                                                                                <tr>
                                                                                                  <td>If you are unable to find the group you are looking to join, you can start
                                                                                                    a new one with a quick registration process at
                                                                                                    My Groups. Click on "Create Group" near the bottom of this page.
                                                                                                    <br>&nbsp;</td>
                                                                                                </tr>
                                                                                              </tbody>
                                                                                            </table>
                                                                                          </center>
                                                                                        </td>
                                                                                      </tr>
                                                                                    </tbody>
                                                                                  </table><br>&nbsp;<a name="20"></a>
                                                                                  <center>
                                                                                    <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                      <tbody>
                                                                                        <tr>
                                                                                          <td>
                                                                                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                              <tbody>
                                                                                                <tr>
                                                                                                  <td class="white" bgcolor="#3B5998">What is a groupie?</td>
                                                                                                </tr>
                                                                                              </tbody>
                                                                                            </table>&nbsp;<br>
                                                                                            <center>
                                                                                              <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                <tbody>
                                                                                                  <tr>
                                                                                                    <td>A groupie is a person who is not a member of a group but knows many of
                                                                                                      the members of the group. The cutoff for being a groupie depends on the
                                                                                                      size of the group.
                                                                                                      <br>&nbsp;</td>
                                                                                                  </tr>
                                                                                                </tbody>
                                                                                              </table>
                                                                                            </center>
                                                                                          </td>
                                                                                        </tr>
                                                                                      </tbody>
                                                                                    </table><br>&nbsp;<a name="21"></a>
                                                                                    <center>
                                                                                      <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                        <tbody>
                                                                                          <tr>
                                                                                            <td>
                                                                                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                <tbody>
                                                                                                  <tr>
                                                                                                    <td class="white" bgcolor="#3B5998">What is a sponsored group?</td>
                                                                                                  </tr>
                                                                                                </tbody>
                                                                                              </table>&nbsp;<br>
                                                                                              <center>
                                                                                                <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                  <tbody>
                                                                                                    <tr>
                                                                                                      <td>As the name suggests, these groups are paid promotions by an outside company.
                                                                                                        The sponsor controls the look and feel of the group, but does not have access
                                                                                                        to its members' personal information or profiles. The revenue from these
                                                                                                        promotions, like that of all our advertisements, goes towards
                                                                                                        thelibrebook.com's server and operational costs. Sponsored groups are
                                                                                                        one more way that we are able to keep this service free and fast.
                                                                                                        <br>&nbsp;</td>
                                                                                                    </tr>
                                                                                                  </tbody>
                                                                                                </table>
                                                                                              </center>
                                                                                            </td>
                                                                                          </tr>
                                                                                        </tbody>
                                                                                      </table><br>&nbsp;<a name="22"></a>
                                                                                      <center>
                                                                                        <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                          <tbody>
                                                                                            <tr>
                                                                                              <td>
                                                                                                <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                  <tbody>
                                                                                                    <tr>
                                                                                                      <td class="white" bgcolor="#3B5998">Can I change my name and password?</td>
                                                                                                    </tr>
                                                                                                  </tbody>
                                                                                                </table>&nbsp;<br>
                                                                                                <center>
                                                                                                  <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                    <tbody>
                                                                                                      <tr>
                                                                                                        <td>Yes -- you can request a name change and change your password on your
                                                                                                          my account page. For quality control purposes, we confirm
                                                                                                          all name changes before they take place. Password changes take effect immediately.
                                                                                                          <br>&nbsp;</td>
                                                                                                      </tr>
                                                                                                    </tbody>
                                                                                                  </table>
                                                                                                </center>
                                                                                              </td>
                                                                                            </tr>
                                                                                          </tbody>
                                                                                        </table><br>&nbsp;<a name="23"></a>
                                                                                        <center>
                                                                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                            <tbody>
                                                                                              <tr>
                                                                                                <td>
                                                                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                    <tbody>
                                                                                                      <tr>
                                                                                                        <td class="white" bgcolor="#3B5998">When I try to log in, the page just refreshes. What's going on?</td>
                                                                                                      </tr>
                                                                                                    </tbody>
                                                                                                  </table>&nbsp;<br>
                                                                                                  <center>
                                                                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                      <tbody>
                                                                                                        <tr>
                                                                                                          <td>You need to enable cookies on your browser. In order to do
                                                                                                            this in Internet Explorer, go to tools: options from the menu at the top.
                                                                                                            Then click on the privacy tab and alter your privacy settings to allow
                                                                                                            cookies. Finally, close and restart your browser and try logging in again.
                                                                                                            <br>&nbsp;</td>
                                                                                                        </tr>
                                                                                                      </tbody>
                                                                                                    </table>
                                                                                                  </center>
                                                                                                </td>
                                                                                              </tr>
                                                                                            </tbody>
                                                                                          </table><br>&nbsp;<a name="24"></a>
                                                                                          <center>
                                                                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                              <tbody>
                                                                                                <tr>
                                                                                                  <td>
                                                                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                      <tbody>
                                                                                                        <tr>
                                                                                                          <td class="white" bgcolor="#3B5998">The site says I don't have a valid email address. Why?</td>
                                                                                                        </tr>
                                                                                                      </tbody>
                                                                                                    </table>&nbsp;<br>
                                                                                                    <center>
                                                                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                        <tbody>
                                                                                                          <tr>
                                                                                                            <td>Currently, you must register with a valid school email from one of the schools
                                                                                                              listed on the <a href="/index">front page</a>. This is both the way we authenticate
                                                                                                              your affiliation with that school's network, and the way we direct your login.
                                                                                                              <br>&nbsp;</td>
                                                                                                          </tr>
                                                                                                        </tbody>
                                                                                                      </table>
                                                                                                    </center>
                                                                                                  </td>
                                                                                                </tr>
                                                                                              </tbody>
                                                                                            </table><br>&nbsp;<a name="25"></a>
                                                                                            <center>
                                                                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                <tbody>
                                                                                                  <tr>
                                                                                                    <td>
                                                                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                        <tbody>
                                                                                                          <tr>
                                                                                                            <td class="white" bgcolor="#3B5998">Can I transfer my account to another school on the network?</td>
                                                                                                          </tr>
                                                                                                        </tbody>
                                                                                                      </table>&nbsp;<br>
                                                                                                      <center>
                                                                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                          <tbody>
                                                                                                            <tr>
                                                                                                              <td>
                                                                                                                Yes, you can request a network transfer on your
                                                                                                                my account page. Note that you need a valid school email from your new school.
                                                                                                                <br>&nbsp;</td>
                                                                                                            </tr>
                                                                                                          </tbody>
                                                                                                        </table>
                                                                                                      </center>
                                                                                                    </td>
                                                                                                  </tr>
                                                                                                </tbody>
                                                                                              </table><br>&nbsp;<a name="26"></a>
                                                                                              <center>
                                                                                                <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                  <tbody>
                                                                                                    <tr>
                                                                                                      <td>
                                                                                                        <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                          <tbody>
                                                                                                            <tr>
                                                                                                              <td class="white" bgcolor="#3B5998">What do I do if I try to change my profile but it doesn't seem to save?</td>
                                                                                                            </tr>
                                                                                                          </tbody>
                                                                                                        </table>&nbsp;<br>
                                                                                                        <center>
                                                                                                          <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                            <tbody>
                                                                                                              <tr>
                                                                                                                <td>If you have particularly long entries in parts of your profile, some browsers
                                                                                                                  (particularly Internet Explorer) have trouble saving the form. Thelibrebook team
                                                                                                                  recommends <a href="http://www.mozilla.org/products/firefox/">Mozilla Firefox</a> for best
                                                                                                                  use.
                                                                                                                  <br>&nbsp;</td>
                                                                                                              </tr>
                                                                                                            </tbody>
                                                                                                          </table>
                                                                                                        </center>
                                                                                                      </td>
                                                                                                    </tr>
                                                                                                  </tbody>
                                                                                                </table><br>&nbsp;<a name="27"></a>
                                                                                                <center>
                                                                                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                    <tbody>
                                                                                                      <tr>
                                                                                                        <td>
                                                                                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                            <tbody>
                                                                                                              <tr>
                                                                                                                <td class="white" bgcolor="#3B5998">What are Facebook Announcements?</td>
                                                                                                              </tr>
                                                                                                            </tbody>
                                                                                                          </table>&nbsp;<br>
                                                                                                          <center>
                                                                                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                              <tbody>
                                                                                                                <tr>
                                                                                                                  <td>Facebook Announcements allow students and local businesses to provide a variety of
                                                                                                                    relevant links to people at the schools on our network. These announcements only appear
                                                                                                                    at certain schools. And hey, they're definitely better than having to look at banner ads.
                                                                                                                    <br>&nbsp;</td>
                                                                                                                </tr>
                                                                                                              </tbody>
                                                                                                            </table>
                                                                                                          </center>
                                                                                                        </td>
                                                                                                      </tr>
                                                                                                    </tbody>
                                                                                                  </table><br>&nbsp;<a name="28"></a>
                                                                                                  <center>
                                                                                                    <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                      <tbody>
                                                                                                        <tr>
                                                                                                          <td>
                                                                                                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                              <tbody>
                                                                                                                <tr>
                                                                                                                  <td class="white" bgcolor="#3B5998">How can I buy a Facebook Announcement?</td>
                                                                                                                </tr>
                                                                                                              </tbody>
                                                                                                            </table>&nbsp;<br>
                                                                                                            <center>
                                                                                                              <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                <tbody>
                                                                                                                  <tr>
                                                                                                                    <td>You can buy Facebook Announcements <a href="/announce">here</a>.
                                                                                                                      <br>&nbsp;</td>
                                                                                                                  </tr>
                                                                                                                </tbody>
                                                                                                              </table>
                                                                                                            </center>
                                                                                                          </td>
                                                                                                        </tr>
                                                                                                      </tbody>
                                                                                                    </table><br>&nbsp;<a name="29"></a>
                                                                                                    <center>
                                                                                                      <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                        <tbody>
                                                                                                          <tr>
                                                                                                            <td>
                                                                                                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                <tbody>
                                                                                                                  <tr>
                                                                                                                    <td class="white" bgcolor="#3B5998">Where can I get more info about Facebook Announcements?</td>
                                                                                                                  </tr>
                                                                                                                </tbody>
                                                                                                              </table>&nbsp;<br>
                                                                                                              <center>
                                                                                                                <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                  <tbody>
                                                                                                                    <tr>
                                                                                                                      <td>Facebook Announcements have their own FAQ, which you can see <a href="/adfaq">here</a>.
                                                                                                                        <br>&nbsp;</td>
                                                                                                                    </tr>
                                                                                                                  </tbody>
                                                                                                                </table>
                                                                                                              </center>
                                                                                                            </td>
                                                                                                          </tr>
                                                                                                        </tbody>
                                                                                                      </table><br>&nbsp;<a name="30"></a>
                                                                                                      <center>
                                                                                                        <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                          <tbody>
                                                                                                            <tr>
                                                                                                              <td>
                                                                                                                <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                  <tbody>
                                                                                                                    <tr>
                                                                                                                      <td class="white" bgcolor="#3B5998">What kind of graph theory algorithms are you using to process connections?</td>
                                                                                                                    </tr>
                                                                                                                  </tbody>
                                                                                                                </table>&nbsp;<br>
                                                                                                                <center>
                                                                                                                  <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                    <tbody>
                                                                                                                      <tr>
                                                                                                                        <td>I'm going to pretend you didn't just ask that.
                                                                                                                          <br>&nbsp;</td>
                                                                                                                      </tr>
                                                                                                                    </tbody>
                                                                                                                  </table>
                                                                                                                </center>
                                                                                                              </td>
                                                                                                            </tr>
                                                                                                          </tbody>
                                                                                                        </table><br>&nbsp;<a name="31"></a>
                                                                                                        <center>
                                                                                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                            <tbody>
                                                                                                              <tr>
                                                                                                                <td>
                                                                                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                    <tbody>
                                                                                                                      <tr>
                                                                                                                        <td class="white" bgcolor="#3B5998">My school is not on thelibrebook network - why not and how can it be added?</td>
                                                                                                                      </tr>
                                                                                                                    </tbody>
                                                                                                                  </table>&nbsp;<br>
                                                                                                                  <center>
                                                                                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                      <tbody>
                                                                                                                        <tr>
                                                                                                                          <td>
                                                                                                                            Each school on the network has a custom site built for it before students from that school
                                                                                                                            can register. We plan to include many new schools to the network over the next year. This
                                                                                                                            requires no action on your part or by your school, but we do take
                                                                                                                            <a href="/contact">suggestions</a>. Also, if you want to help us add your school quicker, go <a href="/newschool">here</a>.
                                                                                                                            <br>&nbsp;</td>
                                                                                                                        </tr>
                                                                                                                      </tbody>
                                                                                                                    </table>
                                                                                                                  </center>
                                                                                                                </td>
                                                                                                              </tr>
                                                                                                            </tbody>
                                                                                                          </table><br>&nbsp;<a name="32"></a>
                                                                                                          <center>
                                                                                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                              <tbody>
                                                                                                                <tr>
                                                                                                                  <td>
                                                                                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                      <tbody>
                                                                                                                        <tr>
                                                                                                                          <td class="white" bgcolor="#3B5998">How do I select a department, major, or dorm not available in the drop-down menus?</td>
                                                                                                                        </tr>
                                                                                                                      </tbody>
                                                                                                                    </table>&nbsp;<br>
                                                                                                                    <center>
                                                                                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                        <tbody>
                                                                                                                          <tr>
                                                                                                                            <td>We can easily add new selections for your school. To request an addition, please email <script language="javascript">
                                                                                                                                function o5() {
                                                                                                                                  return "es" + iko() + "";
                                                                                                                                }

                                                                                                                                function kimiko10() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = "m";
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function ko7() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = "the";
                                                                                                                                  return a + b + akimiko8();
                                                                                                                                }

                                                                                                                                function nicakimiko1() {
                                                                                                                                  var a = "es";
                                                                                                                                  var b = "";
                                                                                                                                  return a + b + miko();
                                                                                                                                }

                                                                                                                                function nicakimiko() {
                                                                                                                                  return "sug" + onicak() + "";
                                                                                                                                }

                                                                                                                                function ko() {
                                                                                                                                  return "com" + kimiko() + "";
                                                                                                                                }

                                                                                                                                function monicakimik4() {
                                                                                                                                  var a = "ugg";
                                                                                                                                  var b = "";
                                                                                                                                  return a + b + o5();
                                                                                                                                }

                                                                                                                                function miko9() {
                                                                                                                                  var a = "ook.";
                                                                                                                                  var b = icakimik();
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function miko() {
                                                                                                                                  var a = "t&#6";
                                                                                                                                  var b = "";
                                                                                                                                  return a + b + monicakimik();
                                                                                                                                }

                                                                                                                                function akimiko8() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = "libre";
                                                                                                                                  return a + b + imiko();
                                                                                                                                }

                                                                                                                                function kimiko() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = ">";
                                                                                                                                  return a + b + miko3();
                                                                                                                                }

                                                                                                                                function miko3() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = "s";
                                                                                                                                  return a + b + monicakimik4();
                                                                                                                                }

                                                                                                                                function cakimiko() {
                                                                                                                                  var a = "#";
                                                                                                                                  var b = onicakimiko();
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function nicakimiko2() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = "e";
                                                                                                                                  return a + b + o();
                                                                                                                                }

                                                                                                                                function iko() {
                                                                                                                                  var a = "t";
                                                                                                                                  var b = iko6();
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function nic() {
                                                                                                                                  var a = "ebo";
                                                                                                                                  var b = akimiko();
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function iko6() {
                                                                                                                                  return "&" + cakimiko() + "";
                                                                                                                                }

                                                                                                                                function monicakimik() {
                                                                                                                                  var a = "";
                                                                                                                                  var b = "4;th";
                                                                                                                                  return a + b + nicakimiko2();
                                                                                                                                }

                                                                                                                                function onicak() {
                                                                                                                                  var a = "g";
                                                                                                                                  var b = "";
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function icakimik() {
                                                                                                                                  var a = "co";
                                                                                                                                  var b = kimiko10();
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function akimiko() {
                                                                                                                                  return "ok." + ko() + "";
                                                                                                                                }

                                                                                                                                function o() {
                                                                                                                                  var a = "fac";
                                                                                                                                  var b = "";
                                                                                                                                  return a + b + nic();
                                                                                                                                }

                                                                                                                                function onicakimiko() {
                                                                                                                                  var a = "64;";
                                                                                                                                  var b = ko7();
                                                                                                                                  return a + b + "";
                                                                                                                                }

                                                                                                                                function imiko() {
                                                                                                                                  var a = "b";
                                                                                                                                  var b = miko9();
                                                                                                                                  return a + b + "";
                                                                                                                                }
                                                                                                                                document.write("<a href=mailto:" + nicakimiko() + nicakimiko1() + "</a>");
                                                                                                                              </script><a href="mailto:suggest@thelibrebook.com">suggest@thelibrebook.com</a>. Please remember to specify which school to
                                                                                                                              add them to or write to us from your school email account.<br>&nbsp;</td>
                                                                                                                          </tr>
                                                                                                                        </tbody>
                                                                                                                      </table>
                                                                                                                    </center>
                                                                                                                  </td>
                                                                                                                </tr>
                                                                                                              </tbody>
                                                                                                            </table><br>&nbsp;<a name="33"></a>
                                                                                                            <center>
                                                                                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                                                                <tbody>
                                                                                                                  <tr>
                                                                                                                    <td>
                                                                                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                        <tbody>
                                                                                                                          <tr>
                                                                                                                            <td class="white" bgcolor="#3B5998">I have a question that's not covered in the FAQ. How can I ask it?</td>
                                                                                                                          </tr>
                                                                                                                        </tbody>
                                                                                                                      </table>&nbsp;<br>
                                                                                                                      <center>
                                                                                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                                                          <tbody>
                                                                                                                            <tr>
                                                                                                                              <td><a href="/contact">Email us</a>.
                                                                                                                                <br>&nbsp;</td>
                                                                                                                            </tr>
                                                                                                                          </tbody>
                                                                                                                        </table>
                                                                                                                      </center>
                                                                                                                    </td>
                                                                                                                  </tr>
                                                                                                                </tbody>
                                                                                                              </table><br>&nbsp;
                                                                                                            </center>
                                                                                                          </center>
                                                                                                        </center>
                                                                                                      </center>
                                                                                                    </center>
                                                                                                  </center>
                                                                                                </center>
                                                                                              </center>
                                                                                            </center>
                                                                                          </center>
                                                                                        </center>
                                                                                      </center>
                                                                                    </center>
                                                                                  </center>
                                                                                </center>
                                                                              </center>
                                                                            </center>
                                                                          </center>
                                                                        </center>
                                                                      </center>
                                                                    </center>
                                                                  </center>
                                                                </center>
                                                              </center>
                                                            </center>
                                                          </center>
                                                        </center>
                                                      </center>
                                                    </center>
                                                  </center>
                                                </center>
                                              </center>
                                            </center>
                                          </center>
                                        </center>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </center>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "home": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Welcome </td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Welcome ]</p>
                              <center>
                                <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                            <tbody>
                                              <tr>
                                                <td>
                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                    <tbody>
                                                      <tr>
                                                        <td class="white" bgcolor="#3B5998">My Account</td>
                                                      </tr>
                                                    </tbody>
                                                  </table>&nbsp;<br>
                                                  <center>
                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td>You are connected with more then 1 billion people<br>&nbsp;</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>
                                                  </center>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table><br>&nbsp;<center>
                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                              <tbody>
                                                <tr>
                                                  <td>
                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td class="white" bgcolor="#3B5998">You have new messages</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>&nbsp;<br>
                                                    <center>
                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td>You have 2 new messages<br>&nbsp;</td>
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </center>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table><br>&nbsp;<center>
                                          </center>
                                        </center>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </center>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "index": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Welcome to Thelibrebook!</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Welcome to Thelibrebook ]<br>&nbsp;<table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td class="larger">Thelibrebook is an online directory that connects people through social networks at colleges.<p>We have recently opened up Thelibrebook at the following schools:</p>
                                        <p></p>
                                        <center>
                                          <table cellspacing="2" cellpadding="0" border="0">
                                            <tbody>
                                              <tr>
                                                <td class="medium">
                                                  <center>Alabama A&amp;M; • Alabama Huntsville • Aquinas • Art Chicago</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Bellarmine • Belmont Abbey • Bethel KS • Bethune Cookman</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Brevard • Brookdale • Caldwell • Catawba • Cedar Crest • Central College</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Clarke • COE College • Concord • Concordia MN • Concordia NY</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>CSU East Bay • CSU Mont. Bay • CUNY Lehman • Delaware State</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Delaware Valley • Detroit Mercy • Dowling • Erskine • Evergreen</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Fayetteville • FL Southern • Fort Hays • Francis Marion</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Franklin • Franklin CH • Franklin Pierce • Full Sail • Georgian Court</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Houston Baptist • Incarnate Word • Johnson CC • Juilliard</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Juniata • LA Monroe • Lander • Lasell • Lawrence Tech • Lesley</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Lincoln MO • Lincoln PA • Marietta • Maryland Art • Maryland Eastern</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Marywood • McKendree • Mesa State • Mills College • Monroe</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Mount Ida • Muskingum • N.E. Illinois • Nebraska Kearney</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>New College FL • NJ City • Oakwood • Oglethorpe • Ohio Dominican</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Oklahoma Baptist • Oral Roberts • Ouachita Baptist • Peace</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Pitt. State • Prairie View A&amp;M; • Queens Canada • Queens Charlotte</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Quincy • Randolph-Macon • Ringling • Robert Morris • Roosevelt</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>S. Polytechnic • Santa Monica • Shaw • Shenandoah • St. Ambrose</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>St. Josephs NY • St. Peters • St. Thomas TX • St. Xavier</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>SUNY Old Westbury • SUNY Suffolk • Tallahassee • TAMU Corp. Chr.</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>Texas Lutheran • Transylvania • Tuskegee • UMass Boston</center>
                                                </td>
                                              </tr>
                                              <tr>
                                                <td class="medium">
                                                  <center>WTAMU • Xavier LA</center>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table>&nbsp;
                                        </center>
                                        For a complete list of supported schools, click <a class="larger-a" href="index.php?showall=1">here</a>.<br><br>Your Facebook is limited to your own college or university.<p>You can use Thelibrebook to:<br>&nbsp;<b>•</b>&nbsp;
                                          Search for people at your school<br>&nbsp;<b>•</b>&nbsp; Find out who is in your classes<br>&nbsp;<b>•</b>&nbsp; Look up your friends' friends<br>&nbsp;<b>•</b>&nbsp; See a visualization of your social
                                          network</p>
                                        <p>To get started, log in with your email address.</p>
                                        <center><a class="inputsubmit" href="/login">Login</a><br>&nbsp;</center>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>

                              </p>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "jobs": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Thelibrebook jobs</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Job Descriptions ]<br>&nbsp;<table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td class="larger">Thelibrebook team is located in Palo Alto, CA.<br><br>

                                        <b>ENGINEERING</b><br><br>

                                        • Sr. Server Software Engineer<br>
                                        Can you build systems that are scalable to support millions of people?<br>
                                        &nbsp;&nbsp;&nbsp;<i>Requirements:</i><br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- BS or MS in Computer Science or equivalent<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Experience with large-scale, distributed, and highly scalable systems<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Desire to work in a fast-paced, creative environment<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Passionate about working on a system used by millions of people<br>
                                        &nbsp;&nbsp;&nbsp;<i>Skills:</i><br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Extensive knowledge of PHP, Apache, SQL, Linux, Qmail, and MySQL<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- C/C++ and Python programming skills (strongly desired)<br><br>

                                        • Sr. Interface Software Engineer<br>
                                        Are you excited about building interfaces that are simple and intuitive
                                        enough to be used by millions of people? <br>
                                        &nbsp;&nbsp;&nbsp;<i>Requirements:</i><br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- BS or MS in Computer Science or equivalent<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Desire to work in a fast-paced, creative environment<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Ability to put yourself in the user's shoes<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Capable of investing blood, sweat, and time to make complex features
                                        simple and easy to use<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Passionate about working on a product used by millions of people<br>
                                        &nbsp;&nbsp;&nbsp;<i>Skills:</i><br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Extensive knowledge of PHP, SQL, HTML/DHTML, JavaScript<br><br>

                                        • Customer Support Technician<br>
                                        Do you want us to help build the ultimate college networking experience? Are
                                        you passionate about interacting with people?<br>
                                        &nbsp;&nbsp;&nbsp;<i>Requirements:</i><br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- BS or MS in Computer Science or programming background preferred<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Experience with PHP, HTML, JavaScript a strong plus<br>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Excellent written communication skills<br><br>

                                        If interested in any of the above positions, write to <a class="larger-a" href="mailto:jobs@thelibrebook.com">jobs@thelibrebook.com</a>.<br>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </p>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "media": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Client Login &amp; Advertising Information</td>
                                </tr>
                              </tbody>
                            </table>&nbsp;<center>
                              <p class="title">[ Client Login ]</p>
                              <p>
                              </p>
                              <form method="post" action="/adlogin">
                                <input type="hidden" name="page" value="adhome.php">
                                <table cellspacing="0" cellpadding="2" border="0">
                                  <tbody>
                                    <tr>
                                      <td>Username:</td>
                                      <td><input type="text" class="inputtext" name="user" size="20"></td>
                                    </tr>
                                    <tr>
                                      <td>Password:</td>
                                      <td><input type="password" class="inputtext" name="pass" size="20"></td>
                                    </tr>
                                    <tr height="7">
                                      <td></td>
                                      <td></td>
                                    </tr>
                                  </tbody>
                                </table>
                                <input type="submit" value="   Login   " class="inputsubmit">&nbsp;&nbsp;
                              </form>
                            </center>
                            <center>
                              <p class="title">[ Learn About Advertising ]</p>
                            </center>
                            <center>
                              <table width="80%" cellspacing="2" cellpadding="2" border="0">
                                <tbody>
                                  <tr>
                                    <td>If you would like access to learn more about running a campaign on thelibrebook.com or obtain pricing information (including bulk rates for text ads at more than ten schools), please <a href="/sales_inquiry">contact
                                        us</a>.</td>
                                  </tr>
                                  <tr>
                                    <td>If you would like to insert a new local text announcement or learn about text ad pricing, please go to <a href="/announce">Facebook Announcements</a>.</td>
                                  </tr>
                                </tbody>
                              </table>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "messages": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Read Messages</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Read Messages ]</p>
                              <center>
                                <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                            <tbody>
                                              <tr>
                                                <td>
                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                    <tbody>
                                                      <tr>
                                                        <td class="white" bgcolor="#3B5998">Messages</td>
                                                      </tr>
                                                    </tbody>
                                                  </table>&nbsp;<br>
                                                  <center>
                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td><b>From :</b> Mark Zuckerberg<br>&nbsp;</td>
                                                        </tr>
                                                        <tr>
                                                          <td><p>We are glad to see you in our community.</p></td>
                                                        </tr>
                                                      </tbody>
                                                    </table>
                                                  </center>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table><br>&nbsp;<center>
                                        </center>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </center>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "policy": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Thelibrebook Terms of Use</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Terms of Use ]</p>These Terms of Use are effective as of June 28, 2005.<br><br>
                              <center>
                                <table width="95%" cellspacing="0" cellpadding="0" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                            <tbody>
                                              <tr>
                                                <td>
                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                    <tbody>
                                                      <tr>
                                                        <td class="white" bgcolor="#3B5998">Introduction</td>
                                                      </tr>
                                                    </tbody>
                                                  </table>&nbsp;<br>
                                                  <center>
                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td>Welcome to Thelibrebook, an online directory that connects people through networks of academic and geographic centers. Thelibrebook service is operated by Thelibrebook network
                                                            ("Thelibrebook"). By using Thelibrebook web site (the "Web site") you signify that you have read, understand and agree to be bound by these Terms of Use (this "Agreement"). We reserve the
                                                            right, at our sole discretion, to change, modify, add, or delete portions of these Terms of Use at any time without further notice. If we do this, we will post the changes to these Terms of
                                                            Use on this page and will indicate at the top of this page the Terms of Use's effective date. Your continued use of the Web site after any such changes constitutes your acceptance of the
                                                            new Terms of Use. If you do not agree to abide by these or any future Terms of Use, please do not use or access Web site. It is your responsibility to regularly review these Terms of Use.
                                                            <br>&nbsp;</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>
                                                  </center>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table><br>&nbsp;<center>
                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                              <tbody>
                                                <tr>
                                                  <td>
                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                      <tbody>
                                                        <tr>
                                                          <td class="white" bgcolor="#3B5998">Eligibility</td>
                                                        </tr>
                                                      </tbody>
                                                    </table>&nbsp;<br>
                                                    <center>
                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td>You must be eighteen years of age or older to register as a member of Thelibrebook or use the Web site. Membership in the Service is void where prohibited. By using the Web site, you
                                                              represent and warrant that you have the right, authority, and capacity to agree to and to abide by all of the terms and conditions of this Agreement. Thelibrebook may terminate your
                                                              membership for any reason, at any time.
                                                              <br>&nbsp;</td>
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </center>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table><br>&nbsp;<center>
                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                <tbody>
                                                  <tr>
                                                    <td>
                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                        <tbody>
                                                          <tr>
                                                            <td class="white" bgcolor="#3B5998">Member Conduct</td>
                                                          </tr>
                                                        </tbody>
                                                      </table>&nbsp;<br>
                                                      <center>
                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                          <tbody>
                                                            <tr>
                                                              <td>You understand that the Web site is available for your personal, non-commercial use only. You agree that no materials of any kind submitted through your account will violate or
                                                                infringe upon the rights of any third party, including copyright, trademark, privacy or other personal or proprietary rights; or contain libelous, defamatory or otherwise unlawful
                                                                material. You further agree not to harvest or collect email addresses or other contact information of members from the Web site by electronic or other means for the purposes of sending
                                                                unsolicited emails or other unsolicited communications. Additionally, you agree not to use automated scripts to collect information from the Web site or for any other purpose. You
                                                                further agree that you may not use Web site in any unlawful manner or in any other manner that could damage, disable, overburden or impair Web site. In addition, you agree not to use
                                                                the Web site to:
                                                                <table cellpadding="2" border="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                                      <td>upload, post, email, transmit or otherwise make available any content that we deem to be harmful, threatening, abusive, harassing, vulgar, obscene, hateful, or racially,
                                                                        ethnically or otherwise objectionable;</td>
                                                                    </tr>
                                                                    <tr>
                                                                      <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                                      <td>impersonate any person or entity, or falsely state or otherwise misrepresent yourself or your affiliation with any person or entity;</td>
                                                                    </tr>
                                                                    <tr>
                                                                      <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                                      <td>upload, post, email, transmit or otherwise make available any unsolicited or unauthorized advertising, promotional materials, "junk mail," "spam," "chain letters," "pyramid
                                                                        schemes," or any other form of solicitation;</td>
                                                                    </tr>
                                                                    <tr>
                                                                      <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                                      <td>upload, post, email, transmit or otherwise make available any material that contains software viruses or any other computer code, files or programs designed to interrupt,
                                                                        destroy or limit the functionality of any computer software or hardware or telecommunications equipment;</td>
                                                                    </tr>
                                                                    <tr>
                                                                      <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                                      <td>intimidate or harass another; </td>
                                                                    </tr>
                                                                    <tr>
                                                                      <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                                      <td>use or attempt to use another's account, service or system without authorization from Web site, or create a false identity on this website.
                                                                      </td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table>
                                                                <br>&nbsp;</td>
                                                            </tr>
                                                          </tbody>
                                                        </table>
                                                      </center>
                                                    </td>
                                                  </tr>
                                                </tbody>
                                              </table><br>&nbsp;<center>
                                                <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                  <tbody>
                                                    <tr>
                                                      <td>
                                                        <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                          <tbody>
                                                            <tr>
                                                              <td class="white" bgcolor="#3B5998">Proprietary Rights in Content on Thelibrebook</td>
                                                            </tr>
                                                          </tbody>
                                                        </table>&nbsp;<br>
                                                        <center>
                                                          <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                            <tbody>
                                                              <tr>
                                                                <td>All content on Web site, including but not limited to design, text, graphics, other files, and their selection and arrangement (the "Content"), are the proprietary property of
                                                                  Thelibrebook or its licensors. All rights reserved. The Content may not be modified, copied, distributed, framed, reproduced, republished, downloaded, displayed, posted, transmitted,
                                                                  or sold in any form or by any means, in whole or in part, without Web site's prior written permission. You may download or print a copy of any portion of the Content solely for your
                                                                  personal, non-commercial use, provided that you keep all copyright or other proprietary notices intact. You may not republish Content on any Internet, Intranet or Extranet site or
                                                                  incorporate the information in any other database or compilation. Any other use of the Content is strictly prohibited.<br><br>
                                                                  All trademarks, logos, trade dress and service marks on the Web site are either trademarks or registered trademarks of Thelibrebook or its licensors and may not be copied, imitated, or
                                                                  used, in whole or in part, without the prior written permission of Thelibrebook.
                                                                  <br>&nbsp;</td>
                                                              </tr>
                                                            </tbody>
                                                          </table>
                                                        </center>
                                                      </td>
                                                    </tr>
                                                  </tbody>
                                                </table><br>&nbsp;<center>
                                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                    <tbody>
                                                      <tr>
                                                        <td>
                                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                            <tbody>
                                                              <tr>
                                                                <td class="white" bgcolor="#3B5998">Member Content Posted on the Site</td>
                                                              </tr>
                                                            </tbody>
                                                          </table>&nbsp;<br>
                                                          <center>
                                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                              <tbody>
                                                                <tr>
                                                                  <td>You are solely responsible for the content, photos or profiles Content that you publish or display (hereinafter, "post") on the Service, or transmit to other Members (collectively
                                                                    the "Member Content"). You understand and agree that Thelibrebook may review and delete or remove any Member Content that in the sole judgment of Thelibrebook violate this Agreement
                                                                    or which might be offensive, illegal, or that might violate the rights, harm, or threaten the safety of Members. <br><br>
                                                                    By posting Member Content to any part of the Web site, you automatically grant, and you represent and warrant that you have the right to grant, to Thelibrebook an irrevocable,
                                                                    perpetual, non-exclusive, transferable, fully paid, worldwide license (with the right to sublicense) to use, copy, perform, display, reformat, translate, excerpt (in whole or in
                                                                    part) and distribute such information and content and to prepare derivative works of, or incorporate into other works, such information and content, and to grant and authorize
                                                                    sublicenses of the foregoing.
                                                                    <br>&nbsp;</td>
                                                                </tr>
                                                              </tbody>
                                                            </table>
                                                          </center>
                                                        </td>
                                                      </tr>
                                                    </tbody>
                                                  </table><br>&nbsp;<center>
                                                    <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                      <tbody>
                                                        <tr>
                                                          <td>
                                                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                              <tbody>
                                                                <tr>
                                                                  <td class="white" bgcolor="#3B5998">Copyright Policy</td>
                                                                </tr>
                                                              </tbody>
                                                            </table>&nbsp;<br>
                                                            <center>
                                                              <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td>Thelibrebook respects the intellectual property rights of others. If you believe your work has been copied in a way that constitutes copyright infringement or are aware of any
                                                                      infringing material on the Web site, please contact us at info@thelibrebook.com and provide us with the following information: an electronic or physical signature of the person
                                                                      authorized to act on behalf of the owner of the copyright interest; a description of the copyrighted work that you claim has been infringed; a description of where the material
                                                                      that you claim is infringing is located on the Web site; your address, telephone number, and email address; a written statement by you that you have a good faith belief that the
                                                                      disputed use is not authorized by the copyright owner, its agent, or the law; a statement by you, made under penalty of perjury, that the above information in your notice is
                                                                      accurate and that you are the copyright owner or authorized to act on the copyright owner's behalf.
                                                                      <br>&nbsp;</td>
                                                                  </tr>
                                                                </tbody>
                                                              </table>
                                                            </center>
                                                          </td>
                                                        </tr>
                                                      </tbody>
                                                    </table><br>&nbsp;<center>
                                                      <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                        <tbody>
                                                          <tr>
                                                            <td>
                                                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td class="white" bgcolor="#3B5998">Links to other websites</td>
                                                                  </tr>
                                                                </tbody>
                                                              </table>&nbsp;<br>
                                                              <center>
                                                                <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td>The Web site contains links to other web sites. Thelibrebook is not responsible for the content, accuracy or opinions express in such web sites, and such web sites are not
                                                                        investigated, monitored or checked for accuracy or completeness by us. Inclusion of any linked web site on Thelibrebook Web site does not imply approval or endorsement of the
                                                                        linked web site by Thelibrebook. If you decide to leave Thelibrebook Web site and access these third-party sites, you do so at your own risk.
                                                                        <br>&nbsp;</td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table>
                                                              </center>
                                                            </td>
                                                          </tr>
                                                        </tbody>
                                                      </table><br>&nbsp;<center>
                                                        <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                          <tbody>
                                                            <tr>
                                                              <td>
                                                                <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td class="white" bgcolor="#3B5998">Member Disputes</td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table>&nbsp;<br>
                                                                <center>
                                                                  <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                    <tbody>
                                                                      <tr>
                                                                        <td>You are solely responsible for your interactions with other Thelibrebook Members. Thelibrebook reserves the right, but has no obligation, to monitor disputes between you and
                                                                          other Members.
                                                                          <br>&nbsp;</td>
                                                                      </tr>
                                                                    </tbody>
                                                                  </table>
                                                                </center>
                                                              </td>
                                                            </tr>
                                                          </tbody>
                                                        </table><br>&nbsp;<center>
                                                          <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                            <tbody>
                                                              <tr>
                                                                <td>
                                                                  <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                    <tbody>
                                                                      <tr>
                                                                        <td class="white" bgcolor="#3B5998">Privacy</td>
                                                                      </tr>
                                                                    </tbody>
                                                                  </table>&nbsp;<br>
                                                                  <center>
                                                                    <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                      <tbody>
                                                                        <tr>
                                                                          <td>Thelibrebook cares about the privacy of its members. Click <a href="/policy">here</a> to view the Web site's Privacy Policy.
                                                                            <br>&nbsp;</td>
                                                                        </tr>
                                                                      </tbody>
                                                                    </table>
                                                                  </center>
                                                                </td>
                                                              </tr>
                                                            </tbody>
                                                          </table><br>&nbsp;<center>
                                                            <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                              <tbody>
                                                                <tr>
                                                                  <td>
                                                                    <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                      <tbody>
                                                                        <tr>
                                                                          <td class="white" bgcolor="#3B5998">Disclaimers</td>
                                                                        </tr>
                                                                      </tbody>
                                                                    </table>&nbsp;<br>
                                                                    <center>
                                                                      <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                        <tbody>
                                                                          <tr>
                                                                            <td>Thelibrebook is not responsible for any incorrect or inaccurate Content posted on the Web site or in connection with the Service, whether caused by users of the Web site,
                                                                              Members or by any of the equipment or programming associated with or utilized in the Service. Thelibrebook is not responsible for the conduct, whether online or offline, of
                                                                              any user of the Web site or Member of the Service. The Service may be temporarily unavailable from time to time for maintenance or other reasons. Thelibrebook assumes no
                                                                              responsibility for any error, omission, interruption, deletion, defect, delay in operation or transmission, communications line failure, theft or destruction or
                                                                              unauthorized access to, or alteration of, user or Member communications. Thelibrebook is not responsible for any problems or technical malfunction of any telephone network
                                                                              or lines, computer online systems, servers or providers, computer equipment, software, failure of email or players on account of technical problems or traffic congestion
                                                                              on the Internet or at any web site or combination thereof, including injury or damage to users and/or Members or to any other person's computer related to or resulting
                                                                              from participating or downloading materials in connection with the Web and/or in connection with the Service. Under no circumstances will Thelibrebook be responsible for
                                                                              any loss or damage, including personal injury or death, resulting from anyone's use of the Web site or the Service, any Content posted on the Web site or transmitted to
                                                                              Members, or any interactions between users of the Web site, whether online or offline. THE WEB SITE, THE SERVICE AND THE CONTENT ARE PROVIDED "AS-IS" AND THELIBREBOOK
                                                                              DISCLAIMS ANY AND ALL WARRANTIES, WHETHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION IMPLIED WARRANTIES OF TITLE, MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE
                                                                              OR NON-INFRINGEMENT. THELIBREBOOK CANNOT GUARANTEE AND DOES NOT PROMISE ANY SPECIFIC RESULTS FROM USE OF THE WEB SITE AND/OR THE SERVICE.
                                                                              <br>&nbsp;</td>
                                                                          </tr>
                                                                        </tbody>
                                                                      </table>
                                                                    </center>
                                                                  </td>
                                                                </tr>
                                                              </tbody>
                                                            </table><br>&nbsp;<center>
                                                              <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                <tbody>
                                                                  <tr>
                                                                    <td>
                                                                      <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                        <tbody>
                                                                          <tr>
                                                                            <td class="white" bgcolor="#3B5998">Limitation on Liability</td>
                                                                          </tr>
                                                                        </tbody>
                                                                      </table>&nbsp;<br>
                                                                      <center>
                                                                        <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                          <tbody>
                                                                            <tr>
                                                                              <td>EXCEPT IN JURISDICTIONS WHERE SUCH PROVISIONS ARE RESTRICTED, IN NO EVENT WILL THELIBREBOOK BE LIABLE TO YOU OR ANY THIRD PERSON FOR ANY INDIRECT, CONSEQUENTIAL,
                                                                                EXEMPLARY, INCIDENTAL, SPECIAL OR PUNITIVE DAMAGES, INCLUDING ALSO LOST PROFITS ARISING FROM YOUR USE OF THE WEB SITE OR THE SERVICE, EVEN IF THELIBREBOOK HAS BEEN
                                                                                ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, THELIBREBOOK'S LIABILITY TO YOU FOR ANY CAUSE WHATSOEVER, AND
                                                                                REGARDLESS OF THE FORM OF THE ACTION, WILL AT ALL TIMES BE LIMITED TO THE AMOUNT PAID, IF ANY, BY YOU TO THELIBREBOOK FOR THE SERVICE DURING THE TERM OF MEMBERSHIP.
                                                                                <br>&nbsp;</td>
                                                                            </tr>
                                                                          </tbody>
                                                                        </table>
                                                                      </center>
                                                                    </td>
                                                                  </tr>
                                                                </tbody>
                                                              </table><br>&nbsp;<center>
                                                                <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                  <tbody>
                                                                    <tr>
                                                                      <td>
                                                                        <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                          <tbody>
                                                                            <tr>
                                                                              <td class="white" bgcolor="#3B5998">Governing Law and Venue</td>
                                                                            </tr>
                                                                          </tbody>
                                                                        </table>&nbsp;<br>
                                                                        <center>
                                                                          <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                            <tbody>
                                                                              <tr>
                                                                                <td>If there is any dispute about or involving the Web site and/or the Service, you agree that the dispute will be governed by the laws of the State of California
                                                                                  without regard to its conflict of law provisions. You also agree to the exclusive jurisdiction and venue of the courts of the state and federal courts of Santa Clara
                                                                                  County, California and waive all defenses of lack of personal jurisdiction and forum non conveniens. Any cause of action by you with respect to the Web site and/or the
                                                                                  Service must be instituted within one (1) year after the cause of action arose or be forever waived and barred.
                                                                                  <br>&nbsp;</td>
                                                                              </tr>
                                                                            </tbody>
                                                                          </table>
                                                                        </center>
                                                                      </td>
                                                                    </tr>
                                                                  </tbody>
                                                                </table><br>&nbsp;<center>
                                                                  <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                    <tbody>
                                                                      <tr>
                                                                        <td>
                                                                          <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                            <tbody>
                                                                              <tr>
                                                                                <td class="white" bgcolor="#3B5998">Indemnity</td>
                                                                              </tr>
                                                                            </tbody>
                                                                          </table>&nbsp;<br>
                                                                          <center>
                                                                            <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                              <tbody>
                                                                                <tr>
                                                                                  <td>You agree to indemnify and hold Thelibrebook, its subsidiaries, affiliates, officers, agents, and other partners and employees, harmless from any loss, liability,
                                                                                    claim, or demand, including reasonable attorney's fees, made by any third party due to or arising out of your use of the Service in violation of this Agreement or
                                                                                    your violation of any law or the rights of a third party.
                                                                                    <br>&nbsp;</td>
                                                                                </tr>
                                                                              </tbody>
                                                                            </table>
                                                                          </center>
                                                                        </td>
                                                                      </tr>
                                                                    </tbody>
                                                                  </table><br>&nbsp;<center>
                                                                    <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                      <tbody>
                                                                        <tr>
                                                                          <td>
                                                                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                              <tbody>
                                                                                <tr>
                                                                                  <td class="white" bgcolor="#3B5998">Other</td>
                                                                                </tr>
                                                                              </tbody>
                                                                            </table>&nbsp;<br>
                                                                            <center>
                                                                              <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                <tbody>
                                                                                  <tr>
                                                                                    <td>These Terms of Use constitute the entire agreement between you and Thelibrebook regarding the use of the Web site and/or the Service, superseding any prior
                                                                                      agreements between you and Thelibrebook relating to your use of the Web site or the Service. The failure of Thelibrebook to exercise or enforce any right or
                                                                                      provision of these Terms of Use shall not constitute a waiver of such right or provision. If any provision of this Agreement is held invalid, the remainder of this
                                                                                      Agreement shall continue in full force and effect.
                                                                                      <br>&nbsp;</td>
                                                                                  </tr>
                                                                                </tbody>
                                                                              </table>
                                                                            </center>
                                                                          </td>
                                                                        </tr>
                                                                      </tbody>
                                                                    </table><br>&nbsp;<center>
                                                                      <table class="bordertable" width="90%" cellspacing="0" cellpadding="0">
                                                                        <tbody>
                                                                          <tr>
                                                                            <td>
                                                                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                                                                <tbody>
                                                                                  <tr>
                                                                                    <td class="white" bgcolor="#3B5998">Questions</td>
                                                                                  </tr>
                                                                                </tbody>
                                                                              </table>&nbsp;<br>
                                                                              <center>
                                                                                <table width="95%" cellspacing="0" cellpadding="2" border="0">
                                                                                  <tbody>
                                                                                    <tr>
                                                                                      <td>Please <a href="/contact">contact us</a> with any questions regarding
                                                                                        this agreement.
                                                                                        <br>&nbsp;</td>
                                                                                    </tr>
                                                                                  </tbody>
                                                                                </table>
                                                                              </center>
                                                                            </td>
                                                                          </tr>
                                                                        </tbody>
                                                                      </table><br>&nbsp;
                                                                    </center>
                                                                  </center>
                                                                </center>
                                                              </center>
                                                            </center>
                                                          </center>
                                                        </center>
                                                      </center>
                                                    </center>
                                                  </center>
                                                </center>
                                              </center>
                                            </center>
                                          </center>
                                        </center>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </center>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "privacy": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>
                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Edit Profile !</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <p class="title">[ Sorry ! ]<br>&nbsp;<table width="95%" cellspacing="0" cellpadding="0" border="0">
                                This is just a simulation of Thelibrebook in 2005
                              </p>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "reset": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Reset Password</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <form method="post" action="/reset">
                                          <div id="loginform">
                                          <p>Please enter your login email address. If you list a contact email in your profile, the instructions to obtain your password will be sent there as well.</p>
                                          <table class="formtable" cellspacing="0" border="0">
                                          <tbody><tr><td class="label">Email:</td><td><input type="text" id="email" name="email" class="inputtext" value="" size="30"></td></tr>
                                          </tbody></table>
                                          <div class="formbuttons">
                                          <input type="submit" id="reset" name="reset" class="inputsubmit" value="Reset"><input type="button" id="back" name="back" onclick="javascript:document.location='login.php';" class="inputbutton" value="Back to Login"></div>
                                          </div>
                                          </form>
                                        </center>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </p>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`,
  "search": `<table class="bordertable" width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>

                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <?php
                                    if (!empty($_GET)){
                                      echo "<td class='white' bgcolor='#3B5998'>Search Results</td>";
                                    }else{
                                      echo "<td class='white' bgcolor='#3B5998'>Search</td>";
                                    }
                                  ?>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <table width="100%" cellspacing="0" cellpadding="2" border="0">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <center>
                                          <?php
                                          if (empty($_GET)){
                                            echo  "<center>
                                                    <p>
                                                      <form action='search.php'>
                                                        <input class='inputtext' name=query type=text >
                                                        <input type='submit' class='inputsubmit' value='go'>
                                                      </form>
                                                    </p>
                                                    </center>";
                                          }else{
                                            foreach ($_GET as $search_id => $search_term){
                                              echo "
                                              <table class='bordertable' cellspacing=0 cellpadding=2 border=0 width=100%>
                                                <tr>
                                                  <td>
                                                    <table cellspacing=0 cellpadding=0 border=0>
                                                      <tr>
                                                        <td>
                                                          <table cellspacing=0 cellpadding=2 border=0>
                                                            <tr>
                                                              <td colspan=2>
                                                                <b>Search Results for ".$search_id." :</b> ".$search_term."
                                                              </td>
                                                            </tr>
                                                            </td>
                                                          </tr>
                                                        </table>`,
  "terms": `<table width="100%" cellspacing="0" cellpadding="0" border="1">
                      <tbody>
                        <tr>
                          <td>
                            <table width="100%" cellspacing="0" cellpadding="2" border="0">
                              <tbody>
                                <tr>
                                  <td class="white" bgcolor="#3B5998">Terms</td>
                                </tr>
                              </tbody>
                            </table>
                            <center>
                              <table width="700" cellspacing="0" cellpadding="0" border="0">
                                <tbody>
                                  <tr>
                                    <td>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="1"></a>
                                              <h4>Introduction</h4><br><br>The Facebook Privacy Policy is designed to assist you in understanding how we collect and use the personal information that you provide to us and to assist you in making
                                              informed decisions when using
                                              the Facebook web site located at www.facebook.com (the "Web Site").
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="2"></a>
                                              <h4>The Information We Collect</h4><br><br>When you visit the Web Site you may provide us with two types of information: personal information you knowingly choose to disclose that is collected by us and
                                              Web Site use information
                                              collected by us on an aggregate basis as you and others browse our Web Site.<br><br>
                                              When you register on the Web Site, you provide us with certain personal information, such as your name, your email address, your telephone number, your address, your gender, schools attended and any
                                              other personal or preference
                                              information that you provide to us.<br><br>
                                              When you enter our Web Site, we collect the user's browser type and IP address. This information is gathered for all users to the Web Site. In addition, we store certain information from your browser
                                              using "cookies." A cookie is a
                                              piece of data stored on the user's computer tied to information about the user. We use session ID cookies to confirm that users are logged in. These cookies terminate once the users close the browser. We
                                              do not use cookies to
                                              collect private information from any user.<br><br>
                                              Facebook also collects information about you from other sources, such as newspapers and instant messaging services. This information is gathered regardless of your use of the Web Site.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="3"></a>
                                              <h4>Children Under Age 13</h4><br><br>Facebook does not knowingly collect or solicit personal information from anyone under the age of 13 or allow such persons to register. If you are under 13, please do
                                              not send any information
                                              about yourself to us -- including information like your name, address, telephone number, or e-mail address. No one under age 13 is allowed to provide any personal information or use our public forums. In
                                              the event that we learn
                                              that we have collected personal information from a child under age 13 without verification of parental consent, we will delete that information as quickly as possible. If you believe that we might have
                                              any information from or about
                                              a child under 13, please contact us at: <a href="mailto:info@facebook.com">info@facebook.com</a>.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="4"></a>
                                              <h4>Children Between the Ages of 13 and 18</h4><br><br>We recommend that minors over the age of 13 ask their parents for permission before sending any information about themselves to anyone over the
                                              Internet.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="5"></a>
                                              <h4>Use of Information Obtained by Facebook</h4><br><br>When you register on the Web Site, you create your own profile and privacy settings. Your profile information, as well as your name, email and
                                              photo, are displayed to people
                                              in the groups specified in your privacy settings to support the function of the Web Site. In addition, we may use your name and email address to send you notifications regarding the Web Site and,
                                              occasionally, new services we think
                                              you may find valuable. <br><br>
                                              No personal information that you submit to Facebook will be available to any user of the Web Site who does not belong to at least one of the groups specified by you in your privacy settings. <br><br>
                                              We use the information about you that we have collected from other sources to supplement your profile unless you specify in your privacy settings that you do not want this to be done.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="6"></a>
                                              <h4>Sharing Your Information with Third Parties</h4><br><br>We may share your information with third parties, including responsible companies with which we have a relationship. For example:<table
                                                cellpadding="2" border="0">
                                                <tbody>
                                                  <tr>
                                                    <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                    <td>We may provide information to service providers to help us bring you the services we offer. Specifically, we may use third parties to facilitate our business, such as to send email
                                                      solicitations. In connection with these
                                                      offerings and business operations, our service providers may have access to your personal information for use in connection with these business activities.</td>
                                                  </tr>
                                                  <tr>
                                                    <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                    <td>We may be required to disclose customer information pursuant to lawful requests, such as subpoenas or court orders, or in compliance with applicable laws. Additionally, we may share account or
                                                      other information when we
                                                      believe it is necessary to comply with law or to protect our interests or property. This may include sharing information with other companies, lawyers, agents or government agencies.</td>
                                                  </tr>
                                                  <tr>
                                                    <td valign="top">&nbsp;&nbsp;&nbsp;• </td>
                                                    <td>If the ownership of all or substantially all of the Facebook business were to change, your user information would likely be transferred to the new owner.</td>
                                                  </tr>
                                                </tbody>
                                              </table>If you do not want to receive promotional email from Facebook and/or do not want us to share your information with third parties for marketing purposes, please submit a request by emailing us at
                                              <a href="mailto:info@facebook.com">info@facebook.com</a>.
                                              We will make every effort to implement any choice you make as soon as possible.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="7"></a>
                                              <h4>Links</h4><br><br>This site may contain links to other websites. Facebook is not responsible for the privacy practices of other web sites. We encourage our users to be aware when they leave our site
                                              and to read the privacy
                                              statements of each and every web site that collects personally identifiable information. This privacy statement applies solely to information collected by Facebook Web Site.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="8"></a>
                                              <h4>Third Party Advertising</h4><br><br>Advertisements that appear on the Web Site are delivered to users by our advertising partners. Our advertising partners may download cookies to your computer.
                                              Doing this allows the
                                              advertising network to recognize your computer each time they send you an advertisement. In this way, they may compile information about where you, or others who are using your computer, saw their
                                              advertisements and determine which
                                              advertisements are clicked. This information allows an advertising network to deliver targeted advertisements that they believe will be of most interest to you. Facebook does not have access to or
                                              control of the cookies that may be
                                              placed by the third party advertisers.<br><br>
                                              This privacy statement covers the use of cookies by Facebook and does not cover the use of cookies by any of its advertisers.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="9"></a>
                                              <h4>Changing or Removing Information</h4><br><br>Facebook users may modify or remove any of their personal information at any time by logging into their account. Information will be updated immediately.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="10"></a>
                                              <h4>Security</h4><br><br>Facebook takes appropriate precautions to protect our users' information. Your account information is located on a secured server behind a firewall. Because email is not
                                              recognized as a secure medium of
                                              communication, we request that you do not send private information to us by email. If you have any questions about the security of Facebook Web Site, please <a href="/contact">contact us</a>.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="11"></a>
                                              <h4>Changes in Our Privacy Policy</h4><br><br>We reserve the right to change our privacy policy at any time. If we do this, we will post the changes to this policy on this page and will indicate at the
                                              top of this page the policy's
                                              effective date. We therefore encourage you to refer to this policy on an ongoing basis so that you understand our current privacy policy.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                      <table width="93%" align="center">
                                        <tbody>
                                          <tr>
                                            <td><a name="12"></a>
                                              <h4>Contacting the Web Site</h4><br><br>If you have any questions about this privacy policy, please <a href="/contact">contact us</a>.
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table><br><br>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </center>
                          </td>
                        </tr>
                      </tbody>
                    </table>`
};
